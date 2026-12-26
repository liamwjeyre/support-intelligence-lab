# Support Intelligence Lab

**Independent portfolio prototype: Liam Worthington-Eyre**  
AI-assisted development · synthetic data · no employer affiliation or production claims

## Why I care about repeat contacts

One of the things I look at in support is why the same question keeps coming back. I developed a tool at Shopify that linked customer-contact patterns and self-help activity to surface documentation gaps. The idea for this lab came directly from that kind of problem.

The dashboard ranks themes using separate contact and self-service populations, lets me inspect fictional knowledge articles and then models what a reduction in demand might mean for capacity. I chose a simple, inspectable calculation rather than pretending the tool can identify cause and effect from a dashboard.

Start with 12 weeks of fictional data and 10 invented articles. The scenario is a way to discuss evidence, quality and potential value, not a claim that contact volumes or costs fell at Shopify.

[Read the case study](https://liamwjeyre.github.io/support-intelligence-lab/case-study.html) · [Try the demo](https://liamwjeyre.github.io/support-intelligence-lab/)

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

The artwork, icons and sharing images live in the [portfolio assets folder](https://github.com/liamwjeyre/liamwjeyre.github.io/tree/main/assets). For a local preview with the original styling, put that folder alongside this project so the relative `../assets/` paths work. The app logic does not need the artwork.
