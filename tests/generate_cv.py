from __future__ import annotations

import argparse
from html import escape
from pathlib import Path
from typing import Any

from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    KeepTogether,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


NAVY = colors.HexColor("#17324D")
TEAL = colors.HexColor("#007F86")
PALE = colors.HexColor("#EAF2F3")
INK = colors.HexColor("#263746")
MUTED = colors.HexColor("#60717D")
RULE = colors.HexColor("#D7E1E5")
PAGE_WIDTH, PAGE_HEIGHT = A4
LEFT_MARGIN = 17 * mm
RIGHT_MARGIN = 17 * mm
CONTENT_WIDTH = PAGE_WIDTH - LEFT_MARGIN - RIGHT_MARGIN


def build_styles() -> dict[str, ParagraphStyle]:
    base = getSampleStyleSheet()["BodyText"]
    return {
        "name": ParagraphStyle(
            "CVName", parent=base, fontName="Helvetica-Bold", fontSize=23,
            leading=27, textColor=colors.white, spaceAfter=2,
        ),
        "title": ParagraphStyle(
            "CVTitle", parent=base, fontName="Helvetica-Bold", fontSize=9,
            leading=12, textColor=colors.HexColor("#8FE0D5"),
        ),
        "contact": ParagraphStyle(
            "CVContact", parent=base, fontName="Helvetica", fontSize=8.5,
            leading=12, textColor=colors.white,
        ),
        "section": ParagraphStyle(
            "CVSection", parent=base, fontName="Helvetica-Bold", fontSize=10,
            leading=13, textColor=NAVY,
        ),
        "body": ParagraphStyle(
            "CVBody", parent=base, fontName="Helvetica", fontSize=8.7,
            leading=12.4, textColor=INK, spaceAfter=2,
        ),
        "skill_label": ParagraphStyle(
            "CVSkillLabel", parent=base, fontName="Helvetica-Bold", fontSize=8.3,
            leading=11, textColor=NAVY,
        ),
        "skill_text": ParagraphStyle(
            "CVSkillText", parent=base, fontName="Helvetica", fontSize=8.3,
            leading=11, textColor=INK,
        ),
        "role": ParagraphStyle(
            "CVRole", parent=base, fontName="Helvetica-Bold", fontSize=10,
            leading=13, textColor=NAVY,
        ),
        "date": ParagraphStyle(
            "CVDate", parent=base, fontName="Helvetica-Bold", fontSize=8,
            leading=11, alignment=TA_RIGHT, textColor=TEAL,
        ),
        "project": ParagraphStyle(
            "CVProject", parent=base, fontName="Helvetica-Bold", fontSize=8.7,
            leading=11, textColor=INK,
        ),
        "project_date": ParagraphStyle(
            "CVProjectDate", parent=base, fontName="Helvetica", fontSize=8,
            leading=11, alignment=TA_RIGHT, textColor=MUTED,
        ),
        "bullet": ParagraphStyle(
            "CVBullet", parent=base, fontName="Helvetica", fontSize=8.5,
            leading=12, leftIndent=11, firstLineIndent=-8, textColor=INK,
            spaceAfter=3,
        ),
        "education": ParagraphStyle(
            "CVEducation", parent=base, fontName="Helvetica", fontSize=8.7,
            leading=12, textColor=INK,
        ),
    }


def paragraph(text: str, style: ParagraphStyle) -> Paragraph:
    return Paragraph(escape(text), style)


def section_heading(title: str, style: ParagraphStyle) -> Table:
    heading = Table([[paragraph(title.upper(), style)]], colWidths=[CONTENT_WIDTH])
    heading.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), PALE),
                ("LINEBEFORE", (0, 0), (0, 0), 3, TEAL),
                ("LEFTPADDING", (0, 0), (-1, -1), 8),
                ("RIGHTPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
            ]
        )
    )
    return heading


def role_heading(
    role: str, dates: str, styles: dict[str, ParagraphStyle]
) -> Table:
    table = Table(
        [[paragraph(role, styles["role"]), paragraph(dates, styles["date"])]],
        colWidths=[CONTENT_WIDTH * 0.68, CONTENT_WIDTH * 0.32],
    )
    table.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
            ]
        )
    )
    return table


def project_entry(
    name: str,
    dates: str,
    description: str,
    styles: dict[str, ParagraphStyle],
) -> KeepTogether:
    heading = Table(
        [[paragraph(name, styles["project"]), paragraph(dates, styles["project_date"])]],
        colWidths=[CONTENT_WIDTH * 0.68, CONTENT_WIDTH * 0.32],
    )
    heading.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
            ]
        )
    )
    return KeepTogether([heading, paragraph(description, styles["body"]), Spacer(1, 4)])


def draw_footer(canvas: Any, document: Any) -> None:
    canvas.saveState()
    if document.page > 1:
        canvas.setFont("Helvetica-Bold", 8)
        canvas.setFillColor(NAVY)
        canvas.drawString(LEFT_MARGIN, PAGE_HEIGHT - 8 * mm, "HIMANSHU PITHADIYA")
        canvas.setFont("Helvetica", 8)
        canvas.setFillColor(MUTED)
        canvas.drawRightString(PAGE_WIDTH - RIGHT_MARGIN, PAGE_HEIGHT - 8 * mm, "QUALITY ASSURANCE ENGINEER")
        canvas.setStrokeColor(RULE)
        canvas.setLineWidth(0.6)
        canvas.line(LEFT_MARGIN, PAGE_HEIGHT - 11 * mm, PAGE_WIDTH - RIGHT_MARGIN, PAGE_HEIGHT - 11 * mm)
    canvas.setStrokeColor(RULE)
    canvas.setLineWidth(0.6)
    canvas.line(LEFT_MARGIN, 13 * mm, PAGE_WIDTH - RIGHT_MARGIN, 13 * mm)
    canvas.setFont("Helvetica", 7.5)
    canvas.setFillColor(MUTED)
    canvas.drawString(LEFT_MARGIN, 8.5 * mm, "HIMANSHU PITHADIYA  |  QUALITY ASSURANCE ENGINEER")
    canvas.drawRightString(PAGE_WIDTH - RIGHT_MARGIN, 8.5 * mm, f"PAGE {document.page}")
    canvas.restoreState()


def create_cv(output_path: Path) -> None:
    styles = build_styles()
    output_path.parent.mkdir(parents=True, exist_ok=True)
    document = SimpleDocTemplate(
        str(output_path),
        pagesize=A4,
        rightMargin=RIGHT_MARGIN,
        leftMargin=LEFT_MARGIN,
        topMargin=15 * mm,
        bottomMargin=20 * mm,
        title="Himanshu Pithadiya - Quality Assurance Engineer",
        author="Himanshu Pithadiya",
        subject="Quality Assurance Engineer CV",
    )

    header = Table(
        [
            [paragraph("HIMANSHU PITHADIYA", styles["name"])],
            [paragraph("QUALITY ASSURANCE ENGINEER", styles["title"])],
            [paragraph("himanshuhp78@gmail.com  |  +91 7383913596  |  Junagadh, Gujarat", styles["contact"])],
        ],
        colWidths=[CONTENT_WIDTH],
    )
    header.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), NAVY),
                ("LEFTPADDING", (0, 0), (-1, -1), 13),
                ("RIGHTPADDING", (0, 0), (-1, -1), 13),
                ("TOPPADDING", (0, 0), (-1, 0), 12),
                ("BOTTOMPADDING", (0, 0), (-1, 0), 1),
                ("TOPPADDING", (0, 1), (-1, 1), 0),
                ("BOTTOMPADDING", (0, 1), (-1, 1), 3),
                ("TOPPADDING", (0, 2), (-1, 2), 1),
                ("BOTTOMPADDING", (0, 2), (-1, 2), 11),
            ]
        )
    )

    story: list[Any] = [header, Spacer(1, 11)]
    story.extend(
        [
            section_heading("Professional Summary", styles["section"]),
            Spacer(1, 5),
            paragraph(
                "Quality Assurance Engineer with 11 years of overall industry experience, including "
                "6+ years in software testing (manual and automation) and 5 years as a Document "
                "Control Specialist. Experienced across the Software Testing Life Cycle (STLC), "
                "test-case creation, functional and regression testing, API testing with Postman, "
                "and defect tracking in Jira for web and mobile platforms. Brings a strong foundation "
                "in data verification, Bill of Materials records, and technical documentation.",
                styles["body"],
            ),
            Spacer(1, 8),
            section_heading("Core Competencies", styles["section"]),
            Spacer(1, 5),
        ]
    )

    competencies = [
        ("Software Testing", "Manual, automation, functional, regression, smoke, sanity, and UAT testing"),
        ("API Testing", "Postman"),
        ("Defect Tracking", "Jira"),
        ("Mobile Testing", "Android and iOS"),
        ("Data and Documentation", "MySQL (basic verification queries), test cases, scenarios, bug reports, BOM records, and data verification"),
    ]
    skills_table = Table(
        [
            [paragraph(label, styles["skill_label"]), paragraph(value, styles["skill_text"])]
            for label, value in competencies
        ],
        colWidths=[CONTENT_WIDTH * 0.25, CONTENT_WIDTH * 0.75],
    )
    skills_table.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LINEBELOW", (0, 0), (-1, -2), 0.4, RULE),
                ("LEFTPADDING", (0, 0), (-1, -1), 5),
                ("RIGHTPADDING", (0, 0), (-1, -1), 5),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
            ]
        )
    )
    story.extend(
        [
            skills_table,
            Spacer(1, 8),
            section_heading("Professional Experience", styles["section"]),
            Spacer(1, 5),
            role_heading("Quality Assurance Engineer (Manual & Automation)", "June 2020 - August 2026", styles),
            paragraph(
                "Tested web and mobile applications, prepared and executed test cases, reported defects, "
                "and verified backend data.",
                styles["body"],
            ),
            Spacer(1, 3),
            project_entry(
                "BubbleApp", "June 2020 - September 2021",
                "Sports platform connecting fans with players through scheduled, timed one-to-one video calls.", styles,
            ),
            project_entry(
                "Grata", "October 2021 - December 2022",
                "Customer recognition and tipping application for service staff and businesses, including ratings, reviews, and digital tips.", styles,
            ),
            PageBreak(),
            role_heading("Quality Assurance Engineer (continued)", "June 2020 - August 2026", styles),
            project_entry(
                "EPC", "January 2023 - April 2024",
                "Engineering, Procurement, and Construction management application for project lifecycles, assets, material purchases, and vendor contracts.", styles,
            ),
            project_entry(
                "Datarover", "May 2024 - August 2026",
                "Business analytics and reporting platform that presents company records through charts, tables, and exportable financial summaries.", styles,
            ),
            section_heading("Previous Professional Experience", styles["section"]),
            Spacer(1, 7),
        ]
    )

    document_control_tasks = [
        "Reviewed Bills of Materials from client companies for electrical parts and components.",
        "Searched the internal server database to identify matching electrical parts and item codes.",
        "Entered part details, specifications, and quantities into the company server system.",
        "Maintained document versions, records, and files for straightforward search and tracking.",
        "Verified entered data against source documents to prevent duplicate or incorrect entries.",
    ]
    previous_experience = [
        role_heading("Document Control Specialist", "June 2015 - June 2020", styles),
        paragraph("Electrical parts documentation, Bill of Materials, and internal server records.", styles["body"]),
        Spacer(1, 4),
    ]
    previous_experience.extend(
        Paragraph(f"- {escape(task)}", styles["bullet"])
        for task in document_control_tasks
    )
    story.append(KeepTogether(previous_experience))

    education_rows = [
        [
            paragraph("Master of Computer Applications (M.C.A.)", styles["skill_label"]),
            paragraph("2016", styles["date"]),
        ],
        [paragraph("Gujarat Technological University (GTU) | CGPA: 7.95", styles["education"]), ""],
        [
            paragraph("Bachelor of Computer Applications (B.C.A.)", styles["skill_label"]),
            paragraph("2012", styles["date"]),
        ],
        [paragraph("Saurashtra University | Result: 59%", styles["education"]), ""],
    ]
    education_table = Table(
        education_rows,
        colWidths=[CONTENT_WIDTH * 0.78, CONTENT_WIDTH * 0.22],
    )
    education_table.setStyle(
        TableStyle(
            [
                ("SPAN", (0, 1), (1, 1)),
                ("SPAN", (0, 3), (1, 3)),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 2),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
            ]
        )
    )
    story.append(
        KeepTogether(
            [
                Spacer(1, 9),
                section_heading("Education", styles["section"]),
                Spacer(1, 6),
                education_table,
            ]
        )
    )

    document.build(story, onFirstPage=draw_footer, onLaterPages=draw_footer)
    print(f"Created {output_path}")


def main() -> None:
    default_output = Path(__file__).with_name("Himanshu_Pithadiya_CV.pdf")
    parser = argparse.ArgumentParser(description="Generate Himanshu Pithadiya's CV as a PDF.")
    parser.add_argument("--output", type=Path, default=default_output, help="PDF output path")
    args = parser.parse_args()
    create_cv(args.output.expanduser().resolve())


if __name__ == "__main__":
    main()