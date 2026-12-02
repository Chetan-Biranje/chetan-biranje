# ShadeX · Chetan Biranje

**Cybersecurity Researcher · Web & API Security · AppSec & DevSecOps**

I research how applications enforce access control, especially across accounts and organizations. I document the security rule, model it in a small demo, and write tests that show what the application actually enforces.

[Portfolio](https://chetanbiranje.vercel.app/) · [Medium](https://chetanbiranje.medium.com/) · [LinkedIn](https://www.linkedin.com/in/chetanbiranje) · [HackerOne](https://hackerone.com/chetanbiranje) · [X](https://x.com/Chetan_Biranje)

## Start with a case study

### Who can change a project in a multi-tenant API?

The demo models four caller types across two fictional organizations. The test suite checks all 12 role/action combinations and verifies that rejected edits leave the stored project unchanged.

[Read the research note](research/multi-tenant-api-authorization-review.md) · [Browse the Python demo](research/api-authorization-demo/) · [View the CI result](https://github.com/Chetan-Biranje/Chetan-Biranje/actions/runs/46970504429)

## Research interests

| Area | Questions I work on |
| --- | --- |
| API authorization | How should object ownership and action permissions be enforced? |
| OAuth and OpenID Connect | Where should applications verify state, redirect destinations, and tokens? |
| Business logic | Which rules have to hold across payment and trading workflows? |
| DevSecOps | How can CI check security rules and keep workflow permissions scoped? |
| Digital forensics | How can logs and other evidence support an incident timeline? |

I do bug bounty research on HackerOne and Bugcrowd and am learning digital forensics and incident response.

## Writing & reporting

- [My first bug bounty report was a duplicate. Here is what I changed.](https://chetanbiranje.medium.com/my-first-bug-bounty-report-was-a-duplicate-here-is-what-i-changed-0ca0e3d234ed)
- [Bug bounty report template](research/bug-bounty-report-template.md)

## Repository index

| Repository | Topic |
|---|---|
| [Bug-Bounty-Research-Notes](https://github.com/Chetan-Biranje/Bug-Bounty-Research-Notes) | Responsible vulnerability research and reporting |
| [OAuth-OIDC-Security-Research](https://github.com/Chetan-Biranje/OAuth-OIDC-Security-Research) | OAuth and OIDC testing notes |
| [API-Authorization-Research](https://github.com/Chetan-Biranje/API-Authorization-Research) | API authorization, BOLA and BFLA |
| [Business-Logic-Security-Research](https://github.com/Chetan-Biranje/Business-Logic-Security-Research) | Business logic flaws |
| [Web-Application-Security-Research](https://github.com/Chetan-Biranje/Web-Application-Security-Research) | Web application security |
| [Application-Security-Playbooks](https://github.com/Chetan-Biranje/Application-Security-Playbooks) | AppSec checklists and playbooks |
| [Secure-Coding-Research](https://github.com/Chetan-Biranje/Secure-Coding-Research) | Secure coding notes |
| [Threat-Modeling-Research](https://github.com/Chetan-Biranje/Threat-Modeling-Research) | Threat modeling |
| [DevSecOps-Security-Research](https://github.com/Chetan-Biranje/DevSecOps-Security-Research) | DevSecOps and supply chain |
| [OWASP-Security-Labs](https://github.com/Chetan-Biranje/OWASP-Security-Labs) | OWASP-based labs |
| [Security-Recon-Research](https://github.com/Chetan-Biranje/Security-Recon-Research) | Reconnaissance methods |
| [Linux-Security-Research](https://github.com/Chetan-Biranje/Linux-Security-Research) | Linux and container hardening |
| [Digital-Forensics-Research](https://github.com/Chetan-Biranje/Digital-Forensics-Research) | Digital forensics |
| [CVE-Analysis-Notes](https://github.com/Chetan-Biranje/CVE-Analysis-Notes) | Defensive write-ups of public CVEs |
| [Bug-Bounty-Report-Templates](https://github.com/Chetan-Biranje/Bug-Bounty-Report-Templates) | Report template and evidence checklists |
| [Python-Security-Utilities](https://github.com/Chetan-Biranje/Python-Security-Utilities) | Small Python security tools |

The index is in [SHADEX-Research-Portfolio](https://github.com/Chetan-Biranje/SHADEX-Research-Portfolio).

## Responsible disclosure

I follow each program’s disclosure rules and keep unpublished report details private. The featured case study uses fictional organizations and synthetic data.
