<p align="center">
  <img src="assets/shadex-command-center.svg" alt="ShadeX at a neon-blue cybersecurity command center" width="960">
</p>
<p align="center"><strong>ShadeX · Chetan Biranje · Cybersecurity Researcher</strong></p>
<p align="center">
  <a href="https://chetanbiranje.vercel.app/">Portfolio</a> ·
  <a href="https://chetanbiranje.medium.com/">Medium</a> ·
  <a href="https://www.linkedin.com/in/chetanbiranje">LinkedIn</a> ·
  <a href="https://hackerone.com/chetanbiranje">HackerOne</a> ·
  <a href="https://x.com/Chetan_Biranje">X</a>
</p>

**Research focus** · Web & API Security · AppSec · DevSecOps

I study how applications enforce access control across accounts and organizations. My research notes connect each security rule to an implementation and the tests that verify it.

[Case study](#case-study) · [Research areas](#research-areas) · [Research notes](#research-notes) · [Repositories](#repositories) · [Achievements](#achievements)

---

## Case study

### Who can change a project in a multi-tenant API?

> [!NOTE]
> **Verification rule:** A denied write must leave the stored project name and archive state unchanged.

**Test environment** · `Python` · `SQLite` · `GitHub Actions`

The demo tests **12 role and action combinations** across two fictional organizations. It checks the response status and the resulting database state.

| Evidence | What it shows |
| --- | --- |
| [Research note](research/multi-tenant-api-authorization-review.md) | Permission matrix and server-side review checks |
| [Python demo and tests](research/api-authorization-demo/) | Authorization logic and database assertions |
| [GitHub Actions run](https://github.com/Chetan-Biranje/Chetan-Biranje/actions/runs/46970504429) | Passing CI run for the regression suite |
| [Medium article](https://chetanbiranje.medium.com/what-should-an-api-authorization-test-assert-after-a-denied-request-f96a7b3f95bc) | Why a denied response alone gives an incomplete test |

<details>
<summary>Open the permission matrix</summary>

| Caller | Read | Rename | Archive |
| --- | --- | --- | --- |
| Viewer | Allowed | Denied | Denied |
| Editor | Allowed | Allowed | Denied |
| Admin | Allowed | Allowed | Allowed |
| User outside the organization | Denied | Denied | Denied |

</details>

## Research areas

| Area | Questions I work on |
| --- | --- |
| API authorization | How should object ownership and action permissions be enforced? |
| OAuth and OpenID Connect | Where should applications verify state, redirect destinations, and tokens? |
| Business logic | Which rules have to hold across payment and trading workflows? |
| DevSecOps | How can CI check security rules and keep workflow permissions scoped? |
| Digital forensics | How can logs and other evidence support an incident timeline? |

I do bug bounty research on HackerOne and Bugcrowd and am learning digital forensics and incident response.

## Research notes

- [My first bug bounty report was a duplicate. Here is what I changed.](https://chetanbiranje.medium.com/my-first-bug-bounty-report-was-a-duplicate-here-is-what-i-changed-0ca0e3d234ed)
- [Bug bounty report template](research/bug-bounty-report-template.md)

## Repositories

[Open the SHADEX Research Portfolio](https://github.com/Chetan-Biranje/SHADEX-Research-Portfolio)

<details>
<summary>Browse the full repository index</summary>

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

</details>

## Achievements

<p align="center">
  <a href="https://github.com/Chetan-Biranje?achievement=pull-shark&amp;tab=achievements"><img src="https://github.githubassets.com/assets/pull-shark-bronze-a37accb528d1.png" width="60" height="60" alt="Pull Shark ×2"></a>
  <a href="https://github.com/Chetan-Biranje?achievement=pair-extraordinaire&amp;tab=achievements"><img src="https://github.githubassets.com/assets/pair-extraordinaire-default-579438a20e01.png" width="60" height="60" alt="Pair Extraordinaire"></a>
  <a href="https://github.com/Chetan-Biranje?achievement=yolo&amp;tab=achievements"><img src="https://github.githubassets.com/assets/yolo-default-be0bbff04951.png" width="60" height="60" alt="YOLO"></a>
  <a href="https://github.com/Chetan-Biranje?achievement=quickdraw&amp;tab=achievements"><img src="https://github.githubassets.com/assets/quickdraw-default-39c6aec8ff89.png" width="60" height="60" alt="Quickdraw"></a>
</p>

[Pull Shark ×2 · Pair Extraordinaire · YOLO · Quickdraw](https://github.com/Chetan-Biranje?tab=achievements)

## Responsible disclosure

> I follow each program’s disclosure rules and keep unpublished report details private. The case study uses fictional organizations and synthetic data.
