# Support Intelligence Lab

**Independent portfolio prototype — Liam Worthington-Eyre**  
AI-assisted development · synthetic data · no employer affiliation or production claims

## Personal project case study

[Read the full case study](https://liamwjeyre.github.io/support-intelligence-lab/case-study.html) · [Open the interactive prototype](https://liamwjeyre.github.io/support-intelligence-lab/)

**Turn recurring customer contacts into a better self-service experience.**

- **Business problem:** Support volume on its own does not reveal whether documentation is findable, useful or simply missing. A manager can see a high-contact theme without knowing where to intervene. I wanted an evidence-led way to turn support demand into a prioritised improvement backlog.
- **Experience informing the design:** At Shopify, I developed an internal pattern-analysis tool linking customer contacts with self-help activity to identify documentation opportunities. Leading enterprise support specialists taught me to look beyond individual ticket metrics and consider recurring customer friction, root causes and the usefulness of shared knowledge.
- **Solution decision:** I chose a transparent priority heuristic rather than an opaque recommendation model. The lab pairs separate contact and self-service populations, ranks opportunity themes, retrieves fictional knowledge articles and then lets a leader test capacity assumptions. The ranking is a starting point for investigation, not evidence that a specific article caused lower contact volume.
- **Enterprise implementation proposal:** Agree one contact theme and an authorised, comparable baseline with support, knowledge-management and analytics owners. Review representative customer journeys, validate the knowledge gap, then pilot an article or retrieval improvement with a defined cohort. Compare changes in contact rate, quality and customer outcomes; assign ownership for documentation and scale only when evidence supports the intervention.
- **Success measures:** Repeat contact rate, Self-service success, Service quality, Capacity released.

**Prototype evidence (not production results):** The live prototype uses 12 weeks of fictional demand data and 10 invented knowledge articles. The ranking, retrieval and scenario calculations are inspectable and tested. No contact reduction, customer outcome or saving is claimed as an actual Shopify result.

## Executive summary

Enterprise support teams commonly have multiple information sources and recurring customer contacts. This original demonstration connects four stages of an evidence-led improvement workflow: analyse support demand; prioritise potential knowledge gaps; retrieve relevant knowledge; and model operational capacity. It is designed to stimulate a credible interview discussion about AI enablement, customer operations and business transformation.

## Run locally

Open `index.html` in a browser with `engine.js` in the same folder. No network connection, dependencies, API keys, or installation are required. Alternatively, start a local static server from the repository directory (`python3 -m http.server 8000`) and visit `http://localhost:8000`.

Run the automated checks with `node test.js` and `node test-ui.js` (Node.js 18+). The UI contract test uses a mock DOM and is not a visual browser test. No build step is required. GitHub Pages can serve the repository root if enabled by the repository owner.

## Features

- **Overview:** filter 12 weeks of fictional data by period and business area, view support demand and self-service success, rank review opportunities, and export a CSV.
- **Knowledge retrieval:** search 10 fictional knowledge articles. A transparent local text-ranking algorithm uses query tokens, inverse document-frequency weights and title weighting. Results include article IDs, text, matched terms and term coverage. Unmatched queries return no result.
- **Impact scenario:** set potential contact reduction, handling time and hourly effort cost to estimate capacity released from the selected contact population. Reset to defaults and adjust assumptions interactively.
- **Methodology:** definitions, algorithm rationale, limitations, governance and a proposed pilot design.

## Calculation definitions and assumptions

| Metric | Definition |
|---|---|
| Self-service success | Count of successful fictional self-service events ÷ self-service views |
| Review priority index | Contacts × (1 − self-service success rate). A relative heuristic, not a measured reduction or causal estimate. |
| Potentially avoided contacts | Round(selected contacts × assumed contact reduction percentage) |
| Potential capacity hours | Potentially avoided contacts × assumed handling minutes ÷ 60 |
| Illustrative capacity value | Capacity hours × illustrative hourly effort cost. Not realised cash savings. |

Contact events and self-service events are separate fictional populations and must not be added together to infer unique customers. All data is generated deterministically in `engine.js`. The knowledge articles are invented for the prototype. The scenario excludes change implementation costs, technology spend, quality assurance costs and operational constraints.

## Architecture

- `engine.js`: deterministic dataset generator, aggregation, weighted statistical text retrieval and impact calculator. Browser-compatible and exposes a Node module for tests.
- `index.html`: responsive dashboard, keyboard-accessible native controls, views and CSV export.
- `test.js`: automated checks for data integrity, filters, retrieval examples, unmatched searches and bounded scenario maths.
- `test-ui.js`: headless DOM contract checks of the interaction handlers.

The retrieval engine is deliberately transparent and deterministic. It is not a live generative AI model or semantic embedding service. A production extension could introduce access-controlled knowledge ingestion, retrieval-augmented generation, grounded citations, evaluation and logging. Do not send sensitive operational data to any external model unless authorised.

## Enterprise pilot proposal

1. Select one contact theme with a documented, validated knowledge gap.
2. Define baseline contact rate, handle time, self-service success, customer satisfaction and quality measures.
3. Pilot a new article or knowledge assistant with representative teams and an appropriate comparison group.
4. Review retrieval accuracy, answer groundedness, escalation quality, adoption and user feedback. Track unintended consequences.
5. Assess measured outcomes against the baseline. Estimate cost and implementation effort, confirm stakeholder ownership and scale only when outcomes justify it.

## Portfolio integrity

This is an original, independent prototype built with AI assistance for career development. It contains no employer code, customer data, confidential documents, employee records or claims of production deployment. Its synthetic results must not be described as actual performance improvements. Use the project to discuss problem framing, operational strategy, governance, testing and business value honestly.

## Visual assets

Project-specific vector artwork, SVG navigation icons, favicons and social preview graphics are maintained in the central [portfolio assets directory](https://github.com/liamwjeyre/liamwjeyre.github.io/tree/main/assets). The published project uses the sibling <code>../assets/</code> path on GitHub Pages; for a fully offline visual preview, place that directory alongside the cloned project folder (the application logic remains independent of the artwork).
