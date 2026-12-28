"""Rebuild the character bank from MOE PDFs, using Primary Chinese for 2024 P2."""

import argparse
import hashlib
import json
import re
from pathlib import Path

import pdfplumber
import pypdfium2


SOURCES = {
    "2015": ("cbcaf24708c8363c118ecd283080bb1d8c851a858c299de9692afc2a0bd1ddfa", (10, 9, 10, 9, 9, 8, 9, 7, 9, 8, 7, 5)),
    "2024": ("461f131f3508e346de0aa5e9dc26298a9bfb8cacad67b7e3cc147a387d287914", (10, 9, 10, 9, 9, 8)),
    "2024-chinese": ("d833e9a4e4e632fb633a04b6471e9e6465a0097c7ea07a43e70913956942c145", (10, 9, 10, 9, 9, 8)),
}
NUMERALS = "一 二 三 四 五 六 七 八 九 十 十一 十二 十三 十四 十五 十六 十七 十八 十九".split()


def cell(page, textpage, bounds):
    left, top, right, bottom = bounds
    first = "".join(page.crop(bounds).extract_text().split())
    second = "".join(textpage.get_text_bounded(left, page.height - bottom, right, page.height - top).split())
    if first != second or not re.fullmatch(r"[\u3400-\u9fff]+", first):
        raise ValueError(f"Disagreement or non-Han cell on page {page.page_number}: {first!r} / {second!r}")
    return first


def extract(edition, path, page_indices=None):
    digest, lengths = SOURCES[edition]
    if hashlib.sha256(path.read_bytes()).hexdigest() != digest:
        raise ValueError(f"{edition}: source changed; verify the edition and layout before importing")
    result = []
    with pdfplumber.open(path) as document, pypdfium2.PdfDocument(path) as independent:
        if len(document.pages) != len(lengths):
            raise ValueError("Unexpected page count")
        for index in range(len(lengths)) if page_indices is None else page_indices:
            page = document.pages[index]
            table = max(page.find_tables(), key=lambda item: item.bbox[3] - item.bbox[1])
            labels = [row.cells[0] for row in table.rows if row.cells[0]][int(edition == "2015"):]
            if len(labels) != lengths[index]:
                raise ValueError(f"Unexpected row count on page {index + 1}")
            split = table.rows[0].cells[1][2]
            right = max(box[2] for box in table.rows[0].cells if box)
            other_page = independent[index]
            textpage = other_page.get_textpage()
            lessons = []
            for offset, (left, top, middle, bottom) in enumerate(labels):
                lesson = cell(page, textpage, (left, top, middle, bottom))
                number = offset + (lengths[index - 1] if index % 2 else 0)
                if lesson != f"第{NUMERALS[number]}课":
                    raise ValueError(f"Unexpected lesson on page {index + 1}: {lesson}")
                reading = cell(page, textpage, (middle, top, split, bottom))
                writing = cell(page, textpage, (split, top, right, bottom))
                lessons.append([lesson, reading, writing])
            result.append(lessons)
            textpage.close()
            other_page.close()
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf2015", type=Path)
    parser.add_argument("pdf2024", type=Path)
    parser.add_argument("pdf2024_chinese", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    editions = []
    for edition, path in [("2015", args.pdf2015), ("2024", args.pdf2024)]:
        pages = []
        volumes = extract(edition, path)
        if edition == "2024":
            volumes[2:4] = extract("2024-chinese", args.pdf2024_chinese, (2, 3))
        for lessons in volumes:
            pages.append("    [\n" + ",\n".join("      " + json.dumps(row, ensure_ascii=False) for row in lessons) + "\n    ]")
        editions.append(f'  "{edition}": [\n' + ",\n".join(pages) + "\n  ]")
    args.output.write_text("{\n" + ",\n".join(editions) + "\n}\n", encoding="utf-8")


if __name__ == "__main__":
    main()
