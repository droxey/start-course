# Grade with Docker and unit tests

From this assignment directory, build the image from instructor-controlled files and run its unit-test suite:

```sh
docker build -t start-course-triage .
docker run --rm --network none --read-only --cap-drop ALL --security-opt no-new-privileges --memory 256m --cpus 1 --pids-limit 64 start-course-triage
```

To grade a submission, set `SUBMISSION` to the absolute path of its `triage.js` file. Mount only that file, read-only, and run the instructor-owned grader. The image runs as an unprivileged user. The timeout is inside the Debian-based image.

```sh
docker run --rm --network none --read-only --cap-drop ALL --security-opt no-new-privileges --memory 256m --cpus 1 --pids-limit 64 --mount "type=bind,source=$SUBMISSION,target=/submission/triage.js,readonly" start-course-triage timeout --kill-after=2s 20s node /grader/grader.js /submission/triage.js
```

The grader emits criterion-level JSON and exits nonzero for incomplete work. Build from a trusted checkout, never from a student's Dockerfile. The supplied checks are formative; for higher-stakes assessment use additional instructor-owned tests and a dedicated isolated runner, not a Docker socket, credential-bearing host mount or privileged container. A container is not an absolute sandbox. The base image uses the Node 22 release tag; pin a verified digest for a reproducible production runner. No hosted grading integration is required.
