# Project brief

## Problem and users
Who is the first user? What should they be able to do?

## Goals and exclusions
Describe the first useful outcome and list what can wait.

## First product spec
Link specs/001-short-name/spec.md once the brief is understood.

## Architecture and constraints
Record the stack, data boundaries and environment restrictions here.

## Local setup and validation
Add verified install, run, test, lint and type-check commands as available.

The optional kit validator uses Node.js 24.2+ independently of the application stack.
Run `npm --prefix tools/kit ci` once, then `npm --prefix tools/kit run check` from the repository root.
