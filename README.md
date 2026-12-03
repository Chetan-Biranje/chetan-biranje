<p align="center">
  <img src="assets/shadex-command-center.svg" alt="ShadeX at a neon-blue cybersecurity command center" width="960">
</p>

<p align="center"><img src="assets/demo-identity-3d.svg" width="960" alt="ShadeX · Chetan Biranje · Cybersecurity Researcher"></p>

## `01` · Connect with me

[![Portfolio](https://img.shields.io/badge/Portfolio-080F1D?style=for-the-badge&logo=firefox&logoColor=39D9FF)](https://chetanbiranje.vercel.app/) [![LinkedIn](https://img.shields.io/badge/LinkedIn-080F1D?style=for-the-badge&logoColor=39D9FF)](https://www.linkedin.com/in/chetanbiranje) [![Medium](https://img.shields.io/badge/Medium-080F1D?style=for-the-badge&logo=medium&logoColor=39D9FF)](https://chetanbiranje.medium.com/) [![HackerOne](https://img.shields.io/badge/HackerOne-080F1D?style=for-the-badge&logo=hackerone&logoColor=39D9FF)](https://hackerone.com/chetanbiranje) [![X](https://img.shields.io/badge/X-080F1D?style=for-the-badge&logo=x&logoColor=39D9FF)](https://x.com/Chetan_Biranje)

## `02` · About Me

<img align="right" width="145" src="assets/demo-arch-3d.svg" alt="3D-style Arch Linux logo">

- Cybersecurity researcher focused on Web & API security.
- Application security, access control and vulnerability research.
- DevSecOps, secure coding and digital forensics learning.
- Arch Linux research workstation.

## `03` · Skills & Tools

![Linux](https://img.shields.io/badge/Arch_Linux-080F1D?style=flat-square&logo=archlinux&logoColor=39D9FF) ![Python](https://img.shields.io/badge/Python-080F1D?style=flat-square&logo=python&logoColor=39D9FF) ![Burp](https://img.shields.io/badge/Burp_Suite-080F1D?style=flat-square&logo=burpsuite&logoColor=39D9FF) ![Docker](https://img.shields.io/badge/Docker-080F1D?style=flat-square&logo=docker&logoColor=39D9FF) ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-080F1D?style=flat-square&logo=githubactions&logoColor=39D9FF)

## `04` · Stats

<sub>Local snapshot cards and live streak. Full activity: <a href="https://github.com/Chetan-Biranje">GitHub profile</a>.</sub>

<p align="center">
<img width="48%" src="assets/demo-stats-local.svg" alt="GitHub statistics">
<img width="48%" src="https://streak-stats.demolab.com?user=Chetan-Biranje&amp;background=080F1D&amp;ring=39D9FF&amp;fire=39D9FF&amp;currStreakLabel=39D9FF&amp;sideLabels=C6D9EB&amp;dates=829AB7&amp;currStreakNum=C6D9EB&amp;sideNums=C6D9EB&amp;border=25445C" alt="Contribution streak">
</p>
<p align="center">
<img width="48%" src="assets/demo-language-local.svg" alt="Profile repository language snapshot">
<img width="48%" src="assets/demo-activity-local.svg" alt="Contribution snapshot">
</p>

## `05` · Achievements

<p align="center">
  <a href="https://github.com/Chetan-Biranje?achievement=pull-shark&amp;tab=achievements"><img src="https://github.githubassets.com/assets/pull-shark-bronze-a37accb528d1.png" width="60" height="60" alt="Pull Shark ×2"></a>
  <a href="https://github.com/Chetan-Biranje?achievement=pair-extraordinaire&amp;tab=achievements"><img src="https://github.githubassets.com/assets/pair-extraordinaire-default-579438a20e01.png" width="60" height="60" alt="Pair Extraordinaire"></a>
  <a href="https://github.com/Chetan-Biranje?achievement=yolo&amp;tab=achievements"><img src="https://github.githubassets.com/assets/yolo-default-be0bbff04951.png" width="60" height="60" alt="YOLO"></a>
  <a href="https://github.com/Chetan-Biranje?achievement=quickdraw&amp;tab=achievements"><img src="https://github.githubassets.com/assets/quickdraw-default-39c6aec8ff89.png" width="60" height="60" alt="Quickdraw"></a>
</p>

[Pull Shark ×2 · Pair Extraordinaire · YOLO · Quickdraw](https://github.com/Chetan-Biranje?tab=achievements)

<details>
<summary><strong>Security Research Portfolio &amp; Technical Publications</strong></summary>

## Research Portfolio

**Research focus** · Web & API Security · AppSec · DevSecOps

I study how applications enforce access control across accounts and organizations. My research notes connect each security rule to an implementation and the tests that verify it.



---

## Featured Case Study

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

## Research Areas

| Area | Questions I work on |
| --- | --- |
| API authorization | How should object ownership and action permissions be enforced? |
| OAuth and OpenID Connect | Where should applications verify state, redirect destinations, and tokens? |
| Business logic | Which rules have to hold across payment and trading workflows? |
| DevSecOps | How can CI check security rules and keep workflow permissions scoped? |
| Digital forensics | How can logs and other evidence support an incident timeline? |

I do bug bounty research on HackerOne and Bugcrowd and am learning digital forensics and incident response.

## Research Publications

- [My first bug bounty report was a duplicate. Here is what I changed.](https://chetanbiranje.medium.com/my-first-bug-bounty-report-was-a-duplicate-here-is-what-i-changed-0ca0e3d234ed)
- [Bug bounty report template](research/bug-bounty-report-template.md)

## Research Repositories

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


## Research Methodology

The following workflow describes the intended approach for authorized security assessments and reproducible research.

1. Establish scope, authorization and test boundaries.
2. Map application architecture, trust boundaries and user roles.
3. Identify security assumptions and formulate test cases.
4. Validate findings in controlled environments with synthetic data.
5. Document evidence, impact, root cause and remediation.
6. Retest fixes and maintain regression tests.

## Technical Research Focus

| Domain | Research topics |
| --- | --- |
| Web & API security | OWASP Top 10, BOLA, BFLA, IDOR, session management |
| Identity & access | OAuth 2.0, OpenID Connect, JWT validation, RBAC |
| Application security | Threat modeling, secure code review, business logic |
| DevSecOps | SAST, DAST, dependency scanning, CI/CD permissions |
| Digital forensics | Evidence handling, log analysis and incident timelines |
| Vulnerability research | Public CVE analysis, reproducibility and remediation |

## Research Resources

- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [OWASP API Security](https://owasp.org/www-project-api-security/)
- [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/)
- [MITRE CWE](https://cwe.mitre.org/)
- [NIST National Vulnerability Database](https://nvd.nist.gov/)

## Research Documentation Standard

Research reports should include scope, environment, reproduction conditions, observed and expected behavior, evidence, impact, remediation and verification status. Confidential program information and credentials must not appear in public artifacts.

## Research Roadmap

- Extend authorization regression tests across additional roles and tenant boundaries.
- Develop controlled OAuth and session-security labs.
- Expand secure CI/CD and supply-chain security research.
- Build defensive CVE analysis and digital forensics exercises.

These are planned research directions, not claims of completed work.

## Responsible Disclosure

> I follow each program’s disclosure rules and keep unpublished report details private. The case study uses fictional organizations and synthetic data.

</details>

<p align="center"><img src="assets/demo-metal-footer.svg" width="960" alt="ShadeX metallic blue footer"></p>
