import { AnalysisSection, CodeBlock } from "@/components/CaseStudy";
import { DetailSection } from "@/components/DetailSection";
import { ProjectScreenshot } from "@/components/ProjectScreenshot";
import type { Locale } from "@/lib/i18n";
import {
  Troubleshooting,
  type TroubleshootingCase,
} from "@/components/Troubleshooting";

const imagePath = "/projects/hq-branch-vpn";
const paragraphStyle = "leading-7 text-zinc-600 dark:text-zinc-400";

const devices = [
  {
    name: "R1",
    addresses: ["210.110.10.1", "192.168.10.254"],
  },
  {
    name: "R2",
    addresses: ["210.110.10.254", "210.110.20.254", "110.28.77.1"],
  },
  {
    name: "R3",
    addresses: ["210.110.20.1", "172.16.10.254"],
  },
  { name: "ns", addresses: ["192.168.10.1"] },
  { name: "Client1", addresses: ["192.168.10.101"] },
  { name: "Client2", addresses: ["172.16.10.101"] },
  { name: "InternetClient", addresses: ["110.28.77.101"] },
] as const;

const content = {
  ko: {
    networkTitle: "네트워크 구성",
    networkIntro:
      "본사와 지사 사이에 인터넷 역할을 하는 R2를 두었습니다. R2에는 본사 내부 네트워크로 가는 경로가 없어, 터널을 거치지 않으면 지사에서 본사 내부 주소에 닿을 수 없습니다.",
    addressNote:
      "주소는 모두 VMware 가상 네트워크 안에서만 쓰는 테스트용 주소입니다.",
    topologyAlt: "본사의 R1과 지사의 R3를 IPsec 터널로 연결한 네트워크 구성도",
    topologyCaption: "본사, 지사, 인터넷 구간과 IPsec 터널",
    tableCaption: "네트워크 장비별 역할과 주소",
    tableHeadings: ["장비", "역할", "주소"],
    deviceRoles: {
      R1: "본사 방화벽, VPN",
      R2: "인터넷 구간",
      R3: "지사 라우터, VPN",
      ns: "DNS, 웹 서버",
      Client1: "본사 PC",
      Client2: "지사 PC",
      InternetClient: "외부 PC",
    },
    tunnelTitle: "IPsec 터널",
    tunnelIntro:
      "R1과 R3에 strongSwan을 설정해 192.168.10.0/24와 172.16.10.0/24를 터널로 묶었습니다. 오래된 3DES와 SHA-1 대신 AES-256-GCM과 ECP-384를 쓰고, 끝에 !를 붙여 정해 둔 암호 방식만 협상하도록 했습니다.",
    tunnelAlt:
      "R1의 strongSwan 상태에 ESTABLISHED와 INSTALLED TUNNEL, AES_GCM_16_256과 ECP_384가 표시된 화면",
    tunnelCaption: "R1에서 확인한 터널 상태 · ESTABLISHED, INSTALLED",
    firewallTitle: "방화벽",
    firewallIntro: (
      <>
        R1의 <code className="font-mono">FORWARD</code>는 기본 차단이고,
        외부에는 웹(80, 443)과 DNS(53)만 열었습니다.
      </>
    ),
    ipsecCheck: (
      <>
        지사 통신은 <code className="font-mono">meta ipsec exists</code>로
        IPsec에서 복호화된 패킷인지 함께 확인합니다. 암호화되지 않은 패킷은
        출발지가 지사 주소여도 이 규칙에 해당하지 않습니다.
      </>
    ),
    dnsTitle: "지사용 DNS 응답",
    dnsIntro:
      "ns는 BIND 9 View로 내부와 외부에 다른 주소를 알려 줍니다. 터널을 연결한 뒤에도 지사에는 외부 주소인 210.110.10.1이 돌아와, 내부 View에 지사 네트워크를 추가했습니다. 이제 지사 PC도 www.test.com을 192.168.10.1로 받습니다.",
    dnsAlt:
      "Client2의 nslookup에서 www.test.com 응답 주소가 210.110.10.1에서 192.168.10.1로 바뀐 화면",
    dnsCaption:
      "Client2의 조회 결과 · 변경 전 210.110.10.1, 변경 후 192.168.10.1",
    encryptionTitle: "암호화 확인",
    encryptionIntro: (
      <>
        지사에서 본사로 핑을 보내며 R2에서 패킷을 캡처하니 ESP 패킷으로
        보였습니다. ICMP만 골라 캡처했을 때는 한 건도 잡히지 않았습니다. ESP의
        SPI(<code className="font-mono">cb06b5ff</code>,{" "}
        <code className="font-mono">c0650b40</code>)도 R1의 터널 정보와 같아 이
        터널로 오간 통신임을 확인했습니다.
      </>
    ),
    espAlt:
      "R2의 tcpdump에서 SPI cb06b5ff와 c0650b40인 ESP 패킷이 양방향으로 오가는 화면",
    espCaption: "R2에서 캡처한 ESP 패킷",
    icmpAlt:
      "R2에서 ICMP만 캡처한 tcpdump 결과에 0 packets captured가 표시된 화면",
    icmpCaption: "R2의 ICMP 캡처 결과 · 0건",
    troubleshootingTitle: "문제 해결 과정",
    nat: {
      title: "터널은 연결됐지만 핑이 가지 않는 문제",
      problem: (
        <>
          R1과 R3의 터널은 <code className="font-mono">ESTABLISHED</code>
          였지만, Client2에서 본사 서버로 보낸 핑에 R2가{" "}
          <code className="font-mono">Destination Net Unreachable</code>로
          응답했습니다.
        </>
      ),
      pingAlt:
        "Client2에서 192.168.10.1로 보낸 핑 네 번에 R2가 Destination Net Unreachable을 반환한 화면",
      pingCaption: "R2(210.110.20.254)가 돌려보낸 응답",
      cause: (
        <>
          R3의 <code className="font-mono">SNAT</code> 규칙이 출발지 주소를
          210.110.20.1로 먼저 바꿨습니다. 터널은 출발지가 172.16.10.0/24인
          패킷만 받기 때문에, 핑이 터널로 들어가지 못하고 인터넷 구간으로
          나갔습니다.
        </>
      ),
      solution: (
        <>
          지사에서 본사로 가는 통신은 주소를 바꾸지 않도록{" "}
          <code className="font-mono">SNAT</code> 규칙 위에 예외를 추가했습니다.
          반대 방향을 위해 R1에도 같은 예외를 넣었습니다.
        </>
      ),
      result:
        "핑이 인터넷 구간으로 나가지 않고 터널로 들어가 R1까지 도착했습니다.",
    },
    forward: {
      title: "터널로 들어온 패킷이 본사에서 사라지는 문제",
      problem:
        "NAT 예외를 추가한 뒤 오류 응답은 사라졌지만, 핑의 응답이 돌아오지 않았습니다.",
      cause: (
        <>
          R1의 터널 카운터에 들어온 패킷은 336바이트(4개), 나간 패킷은 0바이트로
          표시됐습니다. 패킷이 R1까지는 왔고,{" "}
          <code className="font-mono">FORWARD</code>의 기본 차단 정책에 막혔다는
          뜻이었습니다.
        </>
      ),
      solution:
        "방화벽을 모두 여는 대신, IPsec에서 복호화된 지사 통신만 허용하는 규칙을 추가했습니다.",
      result: "Client2에서 본사 서버 192.168.10.1까지 핑이 오갔습니다.",
    },
  },
  en: {
    networkTitle: "Network layout",
    networkIntro:
      "I placed R2 between HQ and the branch to act as the internet. R2 has no route to the internal HQ network, so the branch cannot reach internal HQ addresses without the tunnel.",
    addressNote:
      "All addresses are test addresses used only inside the VMware virtual networks.",
    topologyAlt:
      "Network diagram with R1 at headquarters and R3 at the branch connected by an IPsec tunnel",
    topologyCaption: "HQ, branch, internet segment and IPsec tunnel",
    tableCaption: "Network devices, roles and addresses",
    tableHeadings: ["Device", "Role", "Address"],
    deviceRoles: {
      R1: "HQ firewall, VPN",
      R2: "Internet segment",
      R3: "Branch router, VPN",
      ns: "DNS, web server",
      Client1: "HQ PC",
      Client2: "Branch PC",
      InternetClient: "External PC",
    },
    tunnelTitle: "IPsec tunnel",
    tunnelIntro:
      "I configured strongSwan on R1 and R3 to connect 192.168.10.0/24 and 172.16.10.0/24 through a tunnel. I used AES-256-GCM and ECP-384 instead of the older 3DES and SHA-1, and added ! at the end to allow only the specified algorithms during negotiation.",
    tunnelAlt:
      "R1 strongSwan status showing ESTABLISHED, INSTALLED TUNNEL, AES_GCM_16_256 and ECP_384",
    tunnelCaption: "Tunnel status on R1 · ESTABLISHED, INSTALLED",
    firewallTitle: "Firewall",
    firewallIntro: (
      <>
        R1&apos;s <code className="font-mono">FORWARD</code> chain drops traffic
        by default. Only web (80, 443) and DNS (53) traffic is allowed from
        outside.
      </>
    ),
    ipsecCheck: (
      <>
        For branch traffic, <code className="font-mono">meta ipsec exists</code>{" "}
        also checks that IPsec has decrypted the packet. Unencrypted packets do
        not match this rule, even if their source address belongs to the branch.
      </>
    ),
    dnsTitle: "DNS responses for the branch",
    dnsIntro:
      "The ns server uses BIND 9 views to return different addresses to internal and external clients. Even after the tunnel was connected, the branch still received the external address, 210.110.10.1, so I added the branch network to the internal view. The branch PC now resolves www.test.com to 192.168.10.1.",
    dnsAlt:
      "Client2 nslookup results for www.test.com changing from 210.110.10.1 to 192.168.10.1",
    dnsCaption: "Client2 lookup · Before: 210.110.10.1, after: 192.168.10.1",
    encryptionTitle: "Verifying encryption",
    encryptionIntro: (
      <>
        While sending pings from the branch to HQ, I captured packets on R2 and
        saw ESP traffic. A capture filtered to ICMP found no packets. The ESP
        SPIs (<code className="font-mono">cb06b5ff</code>,{" "}
        <code className="font-mono">c0650b40</code>) also matched R1&apos;s
        tunnel information, confirming that the traffic had passed through this
        tunnel.
      </>
    ),
    espAlt:
      "R2 tcpdump capture showing ESP packets in both directions with SPIs cb06b5ff and c0650b40",
    espCaption: "ESP packets captured on R2",
    icmpAlt: "R2 tcpdump capture filtered to ICMP showing 0 packets captured",
    icmpCaption: "R2 ICMP capture · 0 packets",
    troubleshootingTitle: "Problems and solutions",
    nat: {
      title: "The tunnel was connected, but pings did not get through",
      problem: (
        <>
          The tunnel between R1 and R3 was{" "}
          <code className="font-mono">ESTABLISHED</code>, but R2 returned{" "}
          <code className="font-mono">Destination Net Unreachable</code> when
          Client2 pinged the HQ server.
        </>
      ),
      pingAlt:
        "R2 returning Destination Net Unreachable for all four pings from Client2 to 192.168.10.1",
      pingCaption: "Reply from R2 (210.110.20.254)",
      cause: (
        <>
          R3&apos;s <code className="font-mono">SNAT</code> rule first changed
          the source address to 210.110.20.1. The tunnel only accepts packets
          from 172.16.10.0/24, so the pings went out to the internet segment
          instead of entering the tunnel.
        </>
      ),
      solution: (
        <>
          I added an exception above the <code className="font-mono">SNAT</code>{" "}
          rule to keep the source address unchanged for traffic from the branch
          to HQ. I added the same exception on R1 for traffic in the other
          direction.
        </>
      ),
      result:
        "The pings entered the tunnel and reached R1 instead of going out to the internet segment.",
    },
    forward: {
      title: "Packets entered the tunnel but were dropped at HQ",
      problem:
        "After adding the NAT exception, the error replies stopped, but the pings still received no replies.",
      cause: (
        <>
          R1&apos;s tunnel counters showed 336 bytes received (4 packets) and 0
          bytes sent. This meant the packets had reached R1 but were blocked by
          the <code className="font-mono">FORWARD</code> chain&apos;s default
          drop policy.
        </>
      ),
      solution:
        "Instead of opening the entire firewall, I added a rule allowing only branch traffic decrypted by IPsec.",
      result:
        "Pings between Client2 and the HQ server at 192.168.10.1 succeeded.",
    },
  },
} satisfies Record<Locale, unknown>;

function getTroubleshootingCases(locale: Locale) {
  const t = content[locale];
  return [
    {
      title: t.nat.title,
      problem: (
        <>
          <p>{t.nat.problem}</p>
          <ProjectScreenshot
            locale={locale}
            src={`${imagePath}/ping-unreachable.png`}
            width={716}
            height={162}
            alt={t.nat.pingAlt}
            caption={t.nat.pingCaption}
          />
        </>
      ),
      cause: t.nat.cause,
      solution: (
        <>
          <p>{t.nat.solution}</p>
          <CodeBlock label="R3 · /etc/nftables.conf (SNAT)">
            {
              'ip saddr 172.16.10.0/24 ip daddr 192.168.10.0/24 accept\noifname "ens33" ip saddr 172.16.10.0/24 snat to 210.110.20.1'
            }
          </CodeBlock>
        </>
      ),
      result: t.nat.result,
    },
    {
      title: t.forward.title,
      problem: t.forward.problem,
      cause: (
        <>
          <p>{t.forward.cause}</p>
          <CodeBlock label="R1 · ipsec statusall">
            {
              "IPSec{1}:  INSTALLED, TUNNEL, reqid 1, ESP SPIs: cb06b5ff_i c0650b40_o\nIPSec{1}:  AES_GCM_16_256, 336 bytes_i (4 pkts, 101s ago), 0 bytes_o, rekeying in 36 minutes\nIPSec{1}:   192.168.10.0/24 === 172.16.10.0/24"
            }
          </CodeBlock>
        </>
      ),
      solution: t.forward.solution,
      result: t.forward.result,
    },
  ] satisfies readonly TroubleshootingCase[];
}

export function HqBranchVpnDetails({ locale }: { locale: Locale }) {
  const t = content[locale];
  return (
    <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-24">
      <AnalysisSection id="network-topology" number="01" title={t.networkTitle}>
        <div className="min-w-0 space-y-5 lg:col-span-2">
          <p className={paragraphStyle}>{t.networkIntro}</p>
          <p className={paragraphStyle}>{t.addressNote}</p>
          <ProjectScreenshot
            locale={locale}
            src={`${imagePath}/${locale === "en" ? "topology-en.png" : "topology.png"}`}
            width={1920}
            height={1080}
            alt={t.topologyAlt}
            caption={t.topologyCaption}
            fullWidth
          />
          <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full table-fixed text-left text-xs leading-6 sm:text-sm">
              <caption className="sr-only">{t.tableCaption}</caption>
              <colgroup>
                <col className="w-[32%]" />
                <col className="w-[24%]" />
                <col className="w-[44%]" />
              </colgroup>
              <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300">
                <tr>
                  {t.tableHeadings.map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="px-3 py-3 font-medium sm:px-4"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 text-zinc-600 dark:divide-zinc-800 dark:text-zinc-400">
                {devices.map(({ name, addresses }) => (
                  <tr key={name}>
                    <th
                      scope="row"
                      className="px-3 py-3 align-top font-medium break-words text-zinc-800 sm:px-4 dark:text-zinc-200"
                    >
                      {name}
                    </th>
                    <td className="px-3 py-3 align-top sm:px-4">
                      {t.deviceRoles[name]}
                    </td>
                    <td className="px-3 py-3 align-top font-mono sm:px-4">
                      {addresses.map((address) => (
                        <span key={address} className="block">
                          {address}
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </AnalysisSection>

      <AnalysisSection id="ipsec-tunnel" number="02" title={t.tunnelTitle}>
        <div className="min-w-0 space-y-5">
          <p className={paragraphStyle}>{t.tunnelIntro}</p>
          <CodeBlock label="R1 · /etc/ipsec.conf">
            {
              "conn IPSec\n    left=210.110.10.1\n    leftsubnet=192.168.10.0/24\n    right=210.110.20.1\n    rightsubnet=172.16.10.0/24\n    auto=start\n    authby=secret\n    type=tunnel\n    ike=aes256gcm16-prfsha384-ecp384!\n    esp=aes256gcm16-ecp384!"
            }
          </CodeBlock>
        </div>
        <ProjectScreenshot
          locale={locale}
          src={`${imagePath}/tunnel-established.png`}
          width={1846}
          height={356}
          alt={t.tunnelAlt}
          caption={t.tunnelCaption}
        />
      </AnalysisSection>

      <AnalysisSection id="firewall" number="03" title={t.firewallTitle}>
        <div className="min-w-0 space-y-5">
          <p className={paragraphStyle}>{t.firewallIntro}</p>
          <p className={paragraphStyle}>{t.ipsecCheck}</p>
        </div>
        <CodeBlock label="R1 · /etc/nftables.conf (FORWARD)">
          {
            'chain FORWARD {\n    type filter hook forward priority filter; policy drop;\n    ct state established,related accept\n    meta ipsec exists ip saddr 172.16.10.0/24 ip daddr 192.168.10.0/24 accept\n    iifname "ens34" oifname "ens33" accept\n    iifname "ens33" oifname "ens34" tcp dport { 80, 443 } accept\n    iifname "ens33" oifname "ens34" udp dport 53 accept\n}'
          }
        </CodeBlock>
      </AnalysisSection>

      <AnalysisSection id="branch-dns" number="04" title={t.dnsTitle}>
        <p className={paragraphStyle}>{t.dnsIntro}</p>
        <ProjectScreenshot
          locale={locale}
          src={`${imagePath}/dns-view.png`}
          width={716}
          height={270}
          alt={t.dnsAlt}
          caption={t.dnsCaption}
        />
      </AnalysisSection>

      <AnalysisSection
        id="encryption-verification"
        number="05"
        title={t.encryptionTitle}
      >
        <p className={paragraphStyle}>{t.encryptionIntro}</p>
        <div className="min-w-0 space-y-4">
          <ProjectScreenshot
            locale={locale}
            src={`${imagePath}/isp-esp.png`}
            width={1648}
            height={496}
            alt={t.espAlt}
            caption={t.espCaption}
          />
          <ProjectScreenshot
            locale={locale}
            src={`${imagePath}/isp-icmp.png`}
            width={1400}
            height={252}
            alt={t.icmpAlt}
            caption={t.icmpCaption}
          />
        </div>
      </AnalysisSection>

      <DetailSection
        id="troubleshooting-heading"
        label="Troubleshooting"
        title={t.troubleshootingTitle}
        titleClassName="text-2xl sm:text-3xl"
      >
        <Troubleshooting
          cases={getTroubleshootingCases(locale)}
          locale={locale}
        />
      </DetailSection>
    </div>
  );
}
