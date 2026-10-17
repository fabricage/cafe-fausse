# AI Tooling Summary — Café Fausse

## Tools Used
- **Claude (Anthropic)** — project planning, rubric analysis, and phase-by-phase
  build guidance
- **Cursor (AI IDE)** — code generation and in-editor refactoring

## How They Were Used
I started by loading the project requirements into Claude and using it to
break the assignment into build phases with acceptance criteria for each.
From that plan, I wrote a detailed specification prompt for Cursor covering
the folder structure, database schema, API endpoints, page content, and
styling standards.

Cursor generated the initial code in stages (backend models and routes first,
then frontend scaffolding, pages, forms, and styling). After each stage I
verified the output manually — running the Flask server, checking the tables
in psql, and testing the endpoints — before letting it continue.

## What Worked Well
- Generating the project skeleton and boilerplate (Vite config, routing,
  SQLAlchemy models) was dramatically faster than hand-coding.
- Writing the spec first meant the generated code matched the required
  database schema exactly on the first pass.
- The reservation logic (random table assignment from remaining tables,
  rejection when all 30 are booked) came out correct after I specified the
  algorithm explicitly in the prompt.

## What Didn't Work / Required Manual Fixes
- I'm much more used to just shipping and going live to render and try to deflect local hosting. I dont have the true formal background like other corporate coders in this program with having proper labeling and such I have been a "vibe coder" before vibe coder was a thing. I am the entire team so theres no pr, it is straight to production and fix any issues. So trying my best to expand my knowledge can be challenging with being formalized to th eindustry standard and seeing another true way of how to do things. I prefer working in supabase because of the user interface over pgAdmin. My mac mini would run extremely slow at times with pgAdmin so I had to try to fix a few things as i went to impact the speed of the program.
- Learning to test the booking the reservation and resetting was challenging but a good learning experience as well. 

## Reflection
AI tooling handled the mechanical code generation, but the schema design decisions, verification at each phase, and debugging remained my responsibility. It was nice to see it develop stage by stage and see how the AI is fastly growing now and can accomplish compared to months ago. 
