# Security Policy

## Reporting a vulnerability

If you discover a security issue, please report it privately rather than opening a public issue.

- Email: security@example.com
- Or use GitHub's private vulnerability reporting on this repository.

Please include steps to reproduce and the potential impact. I aim to acknowledge reports within 72 hours and will keep you updated as the issue is resolved.

## Scope

This project never commits secrets. All credentials are provided via environment variables (see `.env.example`). If you find a committed secret, treat it as a vulnerability and report it.
