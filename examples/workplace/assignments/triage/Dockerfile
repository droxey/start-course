FROM node:22-bookworm-slim
WORKDIR /grader
COPY grader.js grader.test.js rubric.json triage.js ./
USER node
CMD ["node", "--test", "grader.test.js"]
