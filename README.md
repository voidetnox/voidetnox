<img src="assets/banner.svg" alt="Void Et Nox: DevOps, SRE and observability. Huginn ok Muninn fljúga hverjan dag" width="100%">

<p align="center">
  <img src="https://img.shields.io/badge/Grafana-Mimir%20·%20Loki%20·%20Alloy-6fd3b8?style=for-the-badge&labelColor=0a0d12&logo=grafana&logoColor=6fd3b8" alt="Grafana stack">
  <img src="https://img.shields.io/badge/Prometheus-Alertmanager-6fd3b8?style=for-the-badge&labelColor=0a0d12&logo=prometheus&logoColor=6fd3b8" alt="Prometheus">
  <img src="https://img.shields.io/badge/Kubernetes-Argo%20CD-6fd3b8?style=for-the-badge&labelColor=0a0d12&logo=kubernetes&logoColor=6fd3b8" alt="Kubernetes">
  <img src="https://img.shields.io/badge/Terraform-Helm-6fd3b8?style=for-the-badge&labelColor=0a0d12&logo=terraform&logoColor=6fd3b8" alt="Terraform">
  <img src="https://img.shields.io/badge/Linux-mainline-b3362f?style=for-the-badge&labelColor=0a0d12&logo=linux&logoColor=e6edf0" alt="Linux">
  <a href="https://www.linkedin.com/in/niyaz-s-6294a5229"><img src="https://img.shields.io/badge/LinkedIn-send%20a%20raven-b3362f?style=for-the-badge&labelColor=0a0d12&logo=linkedin&logoColor=e6edf0" alt="LinkedIn"></a>
</p>

<p align="center"><sub>ᚼ &nbsp; DevOps · SRE · Observability &nbsp; ᚼ</sub></p>

## ᚼ Vörðr

DevOps engineer with 17 years in the trade, from helpdesk to Staff SRE, now deep in SRE and observability: building, running and keeping production visible. My work is the part nobody sees when it goes right: metrics that scale to billions of series, logs and traces you can actually query, and alerts that only wake a human for a reason. Most of it lives in private repos; this page is what happens after dark.

## ᚼ Saga

| Ár | Rank | Deeds |
|---|---|---|
| 2023 → | **Staff SRE** | Monitoring, tracing and logging standards for the whole engineering org. Alerting on business KPIs, incident reviews, runbooks, consulting product teams. AWS, EKS, Argo CD, Prometheus, VictoriaMetrics, Thanos, Loki, OpenTelemetry. |
| 2021–2023 | **DevOps Team Lead** · head of infrastructure | Led the DevOps team. Ran on-prem Kubernetes, Kafka, Redis and PostgreSQL on KVM/VMware with Talos and Flatcar. Owned CI/CD on GitLab and Jenkins, monitoring for every system, and hardware planning and procurement. |
| 2019–2021 | **DevOps engineer** | Rolled out CSP, helped build the DMZ and the L7 DDoS defence of a high-traffic public portal. Ceph and Longhorn storage, BGP/GSLB load balancing, Helm and Kubespray. |
| 2016–2019 | **Virtualization & cloud admin** | Built the ELK log pipeline and data lake for the whole server fleet, brought in Prometheus metrics, upgraded Zabbix, made Citrix NetScaler highly available. |
| 2011–2016 | **Sysadmin** · head of IT | AD, VPN, WSUS, VMware, Asterisk, multi-WAN with MikroTik and Cisco, ELK. Fleets of 150 PCs and 400+ terminals. |
| 2009–2011 | **Helpdesk** | Where it starts: cabling, Wi-Fi, CCTV, telephony, users. |

## ᚼ Nú · mainline Linux on a Pixel 9 Pro

<img src="assets/caiman.webp" alt="Omarchy on a Pixel 9 Pro: quick settings with Wi-Fi, LTE and brightness, launcher with Chromium, Files, Foot and Write" width="260" align="right">

By night I bring up the **Pixel 9 Pro (caiman)** for [Omamobile](https://github.com/omamobile/omamobile): Omarchy, Arch Linux ARM and Hyprland on a mainline kernel.

| Piece | Where |
|---|---|
| Board device tree for caiman | [linux-omamobile](https://github.com/omamobile/linux-omamobile) |
| CM4 panel driver, `gs-decon` bring-up on it | [linux-omamobile](https://github.com/omamobile/linux-omamobile) |
| `max77779`: battery power, charge thresholds | [linux-omamobile](https://github.com/omamobile/linux-omamobile) |
| `gs101-pmu` power domains for Zuma Pro | [linux-omamobile](https://github.com/omamobile/linux-omamobile) |
| Device package, modem state, rescue logging | [omamobile](https://github.com/omamobile/omamobile) |

**[All my upstream PRs →](https://github.com/pulls?q=is%3Apr+author%3Avoidetnox+org%3Aomamobile)** · <sub>work in progress, not a daily phone yet</sub>

<br clear="right">

## ᚼ Vápn

<table>
<tr>
<td width="50%" valign="top"><b>Signals</b><br>Mimir, Prometheus, Alertmanager, Loki, Tempo, Grafana. Collection with Alloy, Beyla and Vector over OTLP.</td>
<td width="50%" valign="top"><b>Platform</b><br>Kubernetes on AWS, Argo CD, Helm, Terraform, Vault.</td>
</tr>
<tr>
<td valign="top"><b>On-call</b><br>PagerDuty routing, alert coverage, SLOs, postmortems.</td>
<td valign="top"><b>Code</b><br>Go, Bash, Python. Exporters, tooling, and the occasional kernel driver.</td>
</tr>
</table>

## ᚼ Hávamál

- **Deyr fé.** Every pod dies. Design for it, then alert on what is left.
- **Gjallarhorn is for Ragnarök.** If nobody has to act, it is a dashboard, not a page.
- **Every label feeds Fenrir.** Cardinality is paid for in memory, forever.
- **A silent raven may be a dead one.** A quiet graph may just be a dead scraper.
- **Steer by the Vegvísir.** The helm of Kubernetes has seven spokes, the old northern compass has eight. Both exist so you do not get lost in the storm.

## ᚼ Mímisbrunnr

<img src="assets/stats.svg" alt="GitHub contributions and upstream work" width="100%">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/voidetnox/voidetnox/output/serpent-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/voidetnox/voidetnox/output/serpent-light.svg">
  <img alt="Contribution graph eaten by Jörmungandr" src="https://raw.githubusercontent.com/voidetnox/voidetnox/output/serpent-dark.svg" width="100%">
</picture>

<p align="center"><sub>ᚼᚢᚴᛁᚾ ᛫ ᚢᚴ ᛫ ᛘᚢᚾᛁᚾ ᛫ ᚠᛚᛁᚢᚴᛅ ᛫ ᚼᚢᛅᚱᛁᛅᚾ ᛫ ᛏᛅᚴ</sub></p>
