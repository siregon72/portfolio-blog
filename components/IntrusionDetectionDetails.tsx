import type { ReactNode } from "react";
import { AnalysisSection, CodeBlock } from "@/components/CaseStudy";
import { ProjectScreenshot } from "@/components/ProjectScreenshot";
import type { Locale } from "@/lib/i18n";

const paragraphStyle = "leading-7 text-zinc-600 dark:text-zinc-400";

function Code({ children }: { children: string }) {
  return <code className="font-mono">{children}</code>;
}

const content = {
  ko: {
    networkTitle: "네트워크 구성",
    networkIntro:
      "외부와 내부 네트워크 사이에 방화벽 fw를 두고, 두 네트워크를 오가는 통신이 모두 fw를 지나게 했습니다. fw에는 nftables와 Suricata를 함께 올렸습니다.",
    addressNote:
      "주소는 모두 VMware 가상 네트워크 안에서만 쓰는 테스트용 주소이고, 공격도 이 안에서만 보냈습니다.",
    topologyAlt:
      "외부의 attacker가 보낸 공격을 fw의 Suricata가 탐지하고 nftables가 막으며, 정상 접속은 내부 웹 서버로 통과하는 구성도",
    topologyCaption: "외부, 방화벽, 내부 웹 서버와 공격·정상 접속의 흐름",
    deviceCaption: "가상 머신별 역할과 주소",
    deviceHeadings: ["장비", "역할", "주소"],
    devices: [
      ["attacker", "외부 PC, 공격 역할", "203.0.113.10"],
      ["fw", "방화벽, 침입 탐지", "203.0.113.254\n192.168.50.254"],
      ["web", "Apache 웹 서버", "192.168.50.10"],
    ],
    firewallTitle: "방화벽",
    firewallIntro: (
      <>
        <Code>FORWARD</Code>는 기본 차단이고, 외부에서는 웹 서버의 80번 포트로만
        들어올 수 있습니다. 외부에서 fw의 80번으로 접속하면 DNAT으로 내부 웹
        서버에 넘깁니다.
      </>
    ),
    firewallLimit:
      "하지만 웹은 열어 두어야 하므로 80번으로 들어오는 공격은 포트 규칙만으로 가려낼 수 없습니다. 그래서 통신 내용과 횟수를 보는 탐지를 더했습니다.",
    detectionTitle: "탐지 규칙",
    detectionIntro:
      "Suricata가 외부 쪽 인터페이스 ens33을 지켜보게 하고, 공격 세 가지를 찾는 규칙을 넣었습니다.",
    ruleCaption: "공격별 탐지 기준",
    ruleHeadings: ["공격", "탐지 기준"],
    rules: [
      ["포트 스캔", "80, 443번이 아닌 포트로 10초 안에 접속 시도 20번 이상"],
      ["웹 공격", "요청 주소에 /etc/passwd가 들어 있음"],
      ["접속 몰아치기", "80번 포트로 10초 안에 접속 시도 50번 이상"],
    ],
    homeNet: (
      <>
        Suricata는 DNAT으로 주소가 바뀌기 전의 패킷을 봅니다. 이때 목적지는 웹
        서버가 아니라 fw의 외부 주소라서, 보호할 네트워크인{" "}
        <Code>HOME_NET</Code>에 내부 대역과 함께 203.0.113.254도 넣었습니다.
      </>
    ),
    blockTitle: "nftables 차단",
    blockIntro: (
      <>
        차단할 주소를 담는 목록 <Code>blocked</Code>를 만들고, 목록에 있는
        주소에서 온 패킷은 버립니다. 우선순위를 <Code>raw</Code>로 두어 DNAT보다
        먼저 처리하므로 공격이 웹 서버로 넘어가지 않습니다. 포트 스캔에서 보이던
        SSH(22)도 외부에서는 닫았습니다.
      </>
    ),
    autoTitle: "자동 차단",
    autoIntro: (
      <>
        Suricata가 <Code>eve.json</Code>에 경고를 남기면, 스크립트가 공격
        경고에서 출발지 주소를 꺼내 차단 목록에 넣습니다.
      </>
    ),
    autoTimeout:
      "차단은 10분 뒤 저절로 풀립니다. 정상 사용자를 잘못 막거나 공격자가 다른 주소로 위장했을 때 계속 막혀 있지 않게 하기 위해서입니다.",
    autoLimit:
      "패킷을 복사해서 보는 탐지 방식이라 첫 공격 요청은 통과하고, 경고가 뜬 뒤의 접속부터 막힙니다.",
    resultTitle: "차단 전후 비교",
    resultIntro:
      "같은 공격을 차단 전과 후에 다시 보내고, 공격하지 않은 주소에서도 접속해 정상 사용자까지 막히지 않는지 확인했습니다.",
    resultCaption: "차단 전후 결과",
    resultHeadings: ["확인한 것", "차단 전", "차단 후"],
    results: [
      ["포트 스캔", "22, 80번 포트가 보임", "열린 포트가 보이지 않음"],
      ["웹 공격", "웹 서버까지 도착", "응답 없음"],
      ["접속 몰아치기", "모두 연결됨", "응답 없음"],
      ["다른 주소의 정상 접속", "연결됨", "연결됨"],
    ],
    resultNote:
      "차단한 뒤에도 Suricata 경고는 계속 남습니다. Suricata가 nftables보다 먼저 패킷을 보기 때문이며, 막힌 공격도 기록으로 확인할 수 있습니다.",
  },
  en: {
    networkTitle: "Network layout",
    networkIntro:
      "I placed a firewall, fw, between the external and internal networks so that all traffic between them passes through it. It runs both nftables and Suricata.",
    addressNote:
      "All addresses are test addresses used only inside the VMware virtual networks, and the attacks were sent only within them.",
    topologyAlt:
      "Diagram in which Suricata on fw detects attacks from the external attacker, nftables blocks them, and normal traffic passes to the internal web server",
    topologyCaption:
      "External network, firewall and internal web server, with attack and normal traffic",
    deviceCaption: "Virtual machines, roles and addresses",
    deviceHeadings: ["Device", "Role", "Address"],
    devices: [
      ["attacker", "External PC, attack source", "203.0.113.10"],
      ["fw", "Firewall, intrusion detection", "203.0.113.254\n192.168.50.254"],
      ["web", "Apache web server", "192.168.50.10"],
    ],
    firewallTitle: "Firewall",
    firewallIntro: (
      <>
        The <Code>FORWARD</Code> chain drops traffic by default, and only port
        80 on the web server is reachable from outside. Connections to port 80
        on fw are passed to the internal web server with DNAT.
      </>
    ),
    firewallLimit:
      "The web port has to stay open, so port rules alone cannot pick out attacks that arrive on port 80. I added detection that looks at the content and rate of the traffic.",
    detectionTitle: "Detection rules",
    detectionIntro:
      "Suricata watches the external interface, ens33, with rules for three kinds of attack.",
    ruleCaption: "Detection criteria for each attack",
    ruleHeadings: ["Attack", "Criteria"],
    rules: [
      [
        "Port scan",
        "20 or more connection attempts within 10 seconds to ports other than 80 and 443",
      ],
      ["Web attack", "/etc/passwd appears in the request URL"],
      [
        "HTTP flood",
        "50 or more connection attempts to port 80 within 10 seconds",
      ],
    ],
    homeNet: (
      <>
        Suricata sees packets before DNAT changes their address. At that point
        the destination is the external address of fw, not the web server, so{" "}
        <Code>HOME_NET</Code> includes 203.0.113.254 as well as the internal
        network.
      </>
    ),
    blockTitle: "Blocking with nftables",
    blockIntro: (
      <>
        A set named <Code>blocked</Code> holds the addresses to block, and
        packets from those addresses are dropped. The chain runs at{" "}
        <Code>raw</Code> priority, before DNAT, so attacks never reach the web
        server. I also closed SSH (22), which the port scan had revealed, to the
        outside.
      </>
    ),
    autoTitle: "Automatic blocking",
    autoIntro: (
      <>
        When Suricata writes an alert to <Code>eve.json</Code>, a script takes
        the source address from the attack alert and adds it to the blocked set.
      </>
    ),
    autoTimeout:
      "Each block expires after 10 minutes, so an address does not stay blocked if a normal user is caught by mistake or an attacker spoofs someone else's address.",
    autoLimit:
      "Suricata inspects a copy of each packet, so the first attack request gets through and blocking starts with connections made after the alert.",
    resultTitle: "Before and after blocking",
    resultIntro:
      "I sent the same attacks before and after blocking, and also connected from an address that had not attacked to check that normal users were not blocked.",
    resultCaption: "Results before and after blocking",
    resultHeadings: ["Check", "Before", "After"],
    results: [
      ["Port scan", "Ports 22 and 80 visible", "No open ports visible"],
      ["Web attack", "Reached the web server", "No response"],
      ["HTTP flood", "All connected", "No response"],
      ["Normal access from another address", "Connected", "Connected"],
    ],
    resultNote:
      "Suricata keeps raising alerts after an address is blocked because it sees packets before nftables does, so blocked attacks still appear in the log.",
  },
} satisfies Record<Locale, unknown>;

function Table({
  caption,
  headings,
  rows,
  columns,
  monoLast = false,
}: {
  caption: string;
  headings: readonly string[];
  rows: readonly (readonly string[])[];
  columns: readonly string[];
  monoLast?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
      <table className="w-full table-fixed text-left text-xs leading-6 sm:text-sm">
        <caption className="sr-only">{caption}</caption>
        <colgroup>
          {columns.map((width, index) => (
            <col key={index} className={width} />
          ))}
        </colgroup>
        <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300">
          <tr>
            {headings.map((heading) => (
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
          {rows.map(([name, ...cells]) => (
            <tr key={name}>
              <th
                scope="row"
                className="px-3 py-3 align-top font-medium break-words text-zinc-800 sm:px-4 dark:text-zinc-200"
              >
                {name}
              </th>
              {cells.map((cell, index) => (
                <td
                  key={index}
                  className={`px-3 py-3 align-top break-words whitespace-pre-line sm:px-4 ${
                    monoLast && index === cells.length - 1 ? "font-mono" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Text({ children }: { children: ReactNode }) {
  return <p className={`${paragraphStyle} max-w-3xl`}>{children}</p>;
}

function Body({ children }: { children: ReactNode }) {
  return <div className="min-w-0 space-y-5 lg:col-span-2">{children}</div>;
}

export function IntrusionDetectionDetails({ locale }: { locale: Locale }) {
  const t = content[locale];
  return (
    <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-24">
      <AnalysisSection id="network-topology" number="01" title={t.networkTitle}>
        <Body>
          <Text>{t.networkIntro}</Text>
          <Text>{t.addressNote}</Text>
          <ProjectScreenshot
            locale={locale}
            src="/projects/intrusion-detection/topology.png"
            width={1920}
            height={1080}
            alt={t.topologyAlt}
            caption={t.topologyCaption}
            fullWidth
          />
          <Table
            caption={t.deviceCaption}
            headings={t.deviceHeadings}
            rows={t.devices}
            columns={["w-[26%]", "w-[36%]", "w-[38%]"]}
            monoLast
          />
        </Body>
      </AnalysisSection>

      <AnalysisSection id="firewall" number="02" title={t.firewallTitle}>
        <Body>
          <Text>{t.firewallIntro}</Text>
          <CodeBlock label="fw · /etc/nftables.conf">
            {
              'chain PREROUTING {\n    type nat hook prerouting priority dstnat; policy accept;\n    iifname "ens33" tcp dport 80 dnat to 192.168.50.10\n}\n\nchain FORWARD {\n    type filter hook forward priority filter; policy drop;\n    ct state established,related accept\n    iifname "ens33" ip daddr 192.168.50.10 tcp dport 80 accept\n    iifname != "ens33" oifname "ens33" accept\n}'
            }
          </CodeBlock>
          <Text>{t.firewallLimit}</Text>
        </Body>
      </AnalysisSection>

      <AnalysisSection
        id="detection-rules"
        number="03"
        title={t.detectionTitle}
      >
        <Body>
          <Text>{t.detectionIntro}</Text>
          <Table
            caption={t.ruleCaption}
            headings={t.ruleHeadings}
            rows={t.rules}
            columns={["w-[30%]", "w-[70%]"]}
          />
          <CodeBlock label="fw · /var/lib/suricata/rules/local.rules">
            {
              'alert http $EXTERNAL_NET any -> $HOME_NET any (msg:"ATTACK web passwd"; \\\n    flow:established,to_server; http.uri; content:"/etc/passwd"; \\\n    classtype:web-application-attack; sid:1000003; rev:1;)\n\nalert tcp $EXTERNAL_NET any -> $HOME_NET 80 (msg:"ATTACK http flood"; \\\n    flow:to_server; flags:S,12; \\\n    threshold:type both, track by_src, count 50, seconds 10; \\\n    classtype:attempted-dos; sid:1000004; rev:1;)'
            }
          </CodeBlock>
          <Text>{t.homeNet}</Text>
        </Body>
      </AnalysisSection>

      <AnalysisSection id="blocking" number="04" title={t.blockTitle}>
        <Body>
          <Text>{t.blockIntro}</Text>
          <CodeBlock label="fw · /etc/nftables.conf">
            {
              'table ip GUARD {\n    set blocked {\n        type ipv4_addr\n        flags timeout\n    }\n    chain PREROUTING {\n        type filter hook prerouting priority raw; policy accept;\n        iifname "ens33" ip saddr @blocked counter drop\n        iifname "ens33" tcp dport 22 counter drop\n    }\n}'
            }
          </CodeBlock>
        </Body>
      </AnalysisSection>

      <AnalysisSection id="auto-blocking" number="05" title={t.autoTitle}>
        <Body>
          <Text>{t.autoIntro}</Text>
          <CodeBlock label="fw · /usr/local/sbin/autoblock.sh">
            {
              'tail -n 0 -F /var/log/suricata/eve.json |\njq --unbuffered -r \'select(.event_type=="alert" and .alert.signature_id>=1000002) | .src_ip\' |\nwhile read -r ip; do\n    nft add element ip GUARD blocked "{ $ip timeout 10m }"\n    echo "$(date +%T) blocked $ip"\ndone'
            }
          </CodeBlock>
          <Text>{t.autoTimeout}</Text>
          <Text>{t.autoLimit}</Text>
        </Body>
      </AnalysisSection>

      <AnalysisSection id="results" number="06" title={t.resultTitle}>
        <Body>
          <Text>{t.resultIntro}</Text>
          <Table
            caption={t.resultCaption}
            headings={t.resultHeadings}
            rows={t.results}
            columns={["w-[34%]", "w-[33%]", "w-[33%]"]}
          />
          <Text>{t.resultNote}</Text>
        </Body>
      </AnalysisSection>
    </div>
  );
}
