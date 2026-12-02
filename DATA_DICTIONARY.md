# Data Dictionary

v0.5 derived fields: matchType (DIRECT_MATCH/COMPLEMENTARY_EXPERTISE/PARTIAL_MATCH; no result = insufficient), context domain/method/objective coverage, original/expanded cosine, concept score, coveredSkills/missingSkills, source field/terms/excerpt. Person components relevance/role/recency/coverage and weights replace the v1 score below. DisplayName optional only with local opt-in; never a unique key. Team requirements are parsed concepts and coverage is project evidence, not certified personal competency. See METHOD_AND_LIMITATIONS.md for current formulas

Snapshot PRPM 2026-12-01 (2569); source CSV UTF-8. Actual complete column inventory: `output/data-audit.json` → schemas. Source files are never rewritten.

| File | Grain / keys | Meaning and limits |
|---|---|---|
| projects.csv | PSU_PROJECT_ID unique | FUND_BUDGET_YEAR Buddhist year; Thai/English title, keyword, abstract; PJ_STATUS_TH operational status; PROJECT_STATUS_TH project form; FACULTY_OWNER_TH project owner only; TOTAL_BUDGET_REQ and TOTAL_BUDGET_REC distinct source amounts in baht |
| persons.csv | PERSON_KEY unique | Provisional identity resolved across STAFF_ID from USER_ID_CARD upstream; no card/actual staff ID exposed. EARLIEST_OBSERVED_PROFILE_DATE earliest observed history; career and verification provisional |
| person_project_relations.csv | project + PERSON_KEY unique | RESEARCH_ROLES historical role(s), not availability |
| unresolved_project_relations.csv | unresolved membership | RESEARCHER_KEY cannot be treated as resolved person or ranked |
| external_memberships.csv | MEMBERSHIP_KEY | Membership records; not unique external people |
| focus_areas.csv | FOCUS_AREA_ID | 12 areas, working Thai label, English name, STRATEGIC_OBJECTIVES SO1–SO5, supplied source reference |
| classification_framework.csv | FOCUS_AREA_ID | WORKING_SCOPE inclusion, BOUNDARY_EXAMPLES exclusions, CONCEPT_GROUPS Thai/English; working definitions, not official additions |
| project_area_scores.csv | project × area | 46,200 pairs; LATENT_SIMILARITY, THRESHOLD, LATENT_CANDIDATE, RULE_STATUS from supplied v0.3 |
| project_area_candidates.csv | project + area | Multi-label candidates; EVIDENCE_TIER distinguishes anchor vs latent-only review; RULE_TERMS text evidence; not expert truth |
| project_mapping_summary.csv | project | Primary supplied latent area and PROJECT_STATE, including NO_CANDIDATE |
| rule_evidence.csv | project + area | v0.1 rule score, concept counts, MATCHED_TERMS and evidence status |
| review_queue.csv | candidate requiring review | EXPERT_LABEL / REVIEW_NOTE supplied review fields; not training labels by default |
| no_candidate_review.csv | no-candidate review subset | Review priorities, not all no-match projects |
| person_area_profiles.csv | PERSON_KEY + area | Supplied preliminary profile aggregates; not certified expertise |
| person_area_project_evidence.csv | person + project + area | Link-level evidence tier, role, year, similarity, rule terms |
| focus_area_summary.csv | area | Supplied baseline counts, overlaps intentional |
| collaboration_edges.csv | unordered PERSON_KEY pair | SHARED_PROJECT_IDS pipe-delimited; weight = distinct co-project count |
| network_person_summary.csv | PERSON_KEY | Historical roles, degree, project-owner faculties (not person affiliation) |
| network_focus_area_summary.csv | area | Supplied per-area candidate network aggregates |

Derived API: `score` = 0.8 best project cosine + 0.2 mean of up to 3 best projects. `coverage` means at least one selected member has retrieved project evidence for the skill query, not expert-certified capability. `gaps` means no selected evidence. `primary/secondary` ordered supplied similarities and remain uncertain. `/api/profile` recomputes project/role evidence by PERSON_KEY.

Local review: output/reviews.jsonl fields project, area, label (include/exclude/uncertain), scrubbed note, timestamp, version. Append-only opinions do not silently overwrite source labels or rankings.
