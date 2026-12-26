import { AnalysisSection, CodeBlock } from "@/components/CaseStudy";
import { DetailSection } from "@/components/DetailSection";
import { ProjectScreenshot } from "@/components/ProjectScreenshot";
import {
  Troubleshooting,
  type TroubleshootingCase,
} from "@/components/Troubleshooting";

const imagePath = "/projects/hq-branch-vpn";
const paragraphStyle = "leading-7 text-zinc-600 dark:text-zinc-400";

const devices = [
  {
    name: "R1",
    role: "본사 방화벽, VPN",
    addresses: ["210.110.10.1", "192.168.10.254"],
  },
  {
    name: "R2",
    role: "인터넷 구간",
    addresses: ["210.110.10.254", "210.110.20.254", "110.28.77.1"],
  },
  {
    name: "R3",
    role: "지사 라우터, VPN",
    addresses: ["210.110.20.1", "172.16.10.254"],
  },
  { name: "ns", role: "DNS, 웹 서버", addresses: ["192.168.10.1"] },
  { name: "Client1", role: "본사 PC", addresses: ["192.168.10.101"] },
  { name: "Client2", role: "지사 PC", addresses: ["172.16.10.101"] },
  { name: "InternetClient", role: "외부 PC", addresses: ["110.28.77.101"] },
] as const;

const troubleshootingCases = [
  {
    title: "터널은 연결됐지만 핑이 가지 않는 문제",
    problem: (
      <>
        <p>
          R1과 R3의 터널은 ESTABLISHED였지만, Client2에서 본사 서버로 보낸 핑에
          R2가 Destination Net Unreachable로 응답했습니다.
        </p>
        <ProjectScreenshot
          src={`${imagePath}/ping-unreachable.png`}
          width={716}
          height={162}
          alt="Client2에서 192.168.10.1로 보낸 핑 네 번에 R2가 Destination Net Unreachable을 반환한 화면"
          caption="R2(210.110.20.254)가 돌려보낸 응답"
        />
      </>
    ),
    cause:
      "R3의 SNAT 규칙이 출발지 주소를 210.110.20.1로 먼저 바꿨습니다. 터널은 출발지가 172.16.10.0/24인 패킷만 받기 때문에, 핑이 터널로 들어가지 못하고 인터넷 구간으로 나갔습니다.",
    solution: (
      <>
        <p>
          지사에서 본사로 가는 통신은 주소를 바꾸지 않도록 SNAT 규칙 위에 예외를
          추가했습니다. 반대 방향을 위해 R1에도 같은 예외를 넣었습니다.
        </p>
        <CodeBlock label="R3 · /etc/nftables.conf (SNAT)">
          {
            'ip saddr 172.16.10.0/24 ip daddr 192.168.10.0/24 accept\noifname "ens33" ip saddr 172.16.10.0/24 snat to 210.110.20.1'
          }
        </CodeBlock>
      </>
    ),
    result:
      "핑이 인터넷 구간으로 나가지 않고 터널로 들어가 R1까지 도착했습니다.",
  },
  {
    title: "터널로 들어온 패킷이 본사에서 사라지는 문제",
    problem:
      "NAT 예외를 추가한 뒤 오류 응답은 사라졌지만, 핑의 응답이 돌아오지 않았습니다.",
    cause: (
      <>
        <p>
          R1의 터널 카운터에 들어온 패킷은 336바이트(4개), 나간 패킷은 0바이트로
          표시됐습니다. 패킷이 R1까지는 왔고, FORWARD의 기본 차단 정책에
          막혔다는 뜻이었습니다.
        </p>
        <ProjectScreenshot
          src={`${imagePath}/tunnel-counters.png`}
          width={1560}
          height={112}
          alt="R1의 IPsec 상태에서 수신 336 bytes_i와 4개 패킷, 송신 0 bytes_o를 표시한 화면"
          caption="R1의 터널 카운터 · 336 bytes_i, 0 bytes_o"
        />
      </>
    ),
    solution:
      "방화벽을 모두 여는 대신, IPsec에서 복호화된 지사 통신만 허용하는 규칙을 추가했습니다.",
    result: "Client2에서 본사 서버 192.168.10.1까지 핑이 오갔습니다.",
  },
  {
    title: "strongSwan이 사전 공유 키를 읽지 못하는 문제",
    problem:
      "키를 저장했는데도 strongSwan이 읽는 /etc/ipsec.secrets에는 키가 없었습니다.",
    cause: "파일 이름에서 s가 빠진 /etc/ipsec.secret에 키가 저장돼 있었습니다.",
    solution:
      "키를 /etc/ipsec.secrets로 옮기고 R1과 R3에 같은 값이 들어 있는지 확인했습니다.",
    result: "두 라우터가 서로를 인증하고 터널을 연결했습니다.",
  },
  {
    title: "Debian 13에서 ipsec 명령을 찾을 수 없는 문제",
    problem:
      "strongswan 패키지를 설치했지만 R3에서 ipsec 명령이 실행되지 않았습니다.",
    cause:
      "Debian 13의 strongswan 패키지는 ipsec 대신 swanctl을 쓰는 구성을 기본으로 설치합니다.",
    solution: "ipsec.conf 방식에 필요한 strongswan-charon을 설치했습니다.",
    result:
      "R1과 R3에서 같은 방식으로 터널을 설정하고 관리할 수 있게 됐습니다.",
  },
] satisfies readonly TroubleshootingCase[];

export function HqBranchVpnDetails() {
  return (
    <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-24">
      <AnalysisSection id="network-topology" number="01" title="네트워크 구성">
        <div className="min-w-0 space-y-5 lg:col-span-2">
          <p className={paragraphStyle}>
            본사와 지사 사이에 인터넷 역할을 하는 R2를 두었습니다. R2에는 본사
            내부 네트워크로 가는 경로가 없어, 터널을 거치지 않으면 지사에서 본사
            내부 주소에 닿을 수 없습니다.
          </p>
          <p className={paragraphStyle}>
            주소는 모두 VMware 가상 네트워크 안에서만 쓰는 실습용 주소입니다.
          </p>
          <ProjectScreenshot
            src={`${imagePath}/topology.png`}
            width={1920}
            height={1080}
            alt="본사의 R1과 지사의 R3를 IPsec 터널로 연결한 네트워크 구성도"
            caption="본사, 지사, 인터넷 구간과 IPsec 터널"
            fullWidth
          />
          <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full table-fixed text-left text-xs leading-6 sm:text-sm">
              <caption className="sr-only">네트워크 장비별 역할과 주소</caption>
              <colgroup>
                <col className="w-1/4" />
                <col className="w-1/4" />
                <col className="w-1/2" />
              </colgroup>
              <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300">
                <tr>
                  {["장비", "역할", "주소"].map((heading) => (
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
                {devices.map(({ name, role, addresses }) => (
                  <tr key={name}>
                    <th
                      scope="row"
                      className="px-3 py-3 align-top font-medium break-words text-zinc-800 sm:px-4 dark:text-zinc-200"
                    >
                      {name}
                    </th>
                    <td className="px-3 py-3 align-top sm:px-4">{role}</td>
                    <td className="px-3 py-3 align-top font-mono sm:px-4">
                      {addresses.map((address, index) => (
                        <span key={address} className="inline-block">
                          {index > 0 && <span aria-hidden="true"> / </span>}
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

      <AnalysisSection id="ipsec-tunnel" number="02" title="IPsec 터널">
        <div className="min-w-0 space-y-5">
          <p className={paragraphStyle}>
            R1과 R3에 strongSwan을 설정해 192.168.10.0/24와 172.16.10.0/24를
            터널로 묶었습니다. 강의 자료의 3DES와 SHA-1 대신 AES-256-GCM과
            ECP-384를 쓰고, 끝에 !를 붙여 정해 둔 암호 방식만 협상하도록
            했습니다.
          </p>
          <CodeBlock label="R1 · /etc/ipsec.conf">
            {
              "conn IPSec\n    left=210.110.10.1\n    leftsubnet=192.168.10.0/24\n    right=210.110.20.1\n    rightsubnet=172.16.10.0/24\n    auto=start\n    authby=secret\n    type=tunnel\n    ike=aes256gcm16-prfsha384-ecp384!\n    esp=aes256gcm16-ecp384!"
            }
          </CodeBlock>
        </div>
        <ProjectScreenshot
          src={`${imagePath}/tunnel-established.png`}
          width={1846}
          height={356}
          alt="R1의 strongSwan 상태에 ESTABLISHED와 INSTALLED TUNNEL, AES_GCM_16_256과 ECP_384가 표시된 화면"
          caption="R1에서 확인한 터널 상태 · ESTABLISHED, INSTALLED"
        />
      </AnalysisSection>

      <AnalysisSection id="firewall" number="03" title="방화벽">
        <div className="min-w-0 space-y-5">
          <p className={paragraphStyle}>
            R1의 FORWARD는 기본 차단이고, 외부에는 웹(80, 443)과 DNS(53)만
            열었습니다.
          </p>
          <p className={paragraphStyle}>
            지사 통신은 meta ipsec exists로 IPsec에서 복호화된 패킷인지 함께
            확인합니다. 암호화되지 않은 패킷은 출발지가 지사 주소여도 이 규칙에
            해당하지 않습니다.
          </p>
        </div>
        <CodeBlock label="R1 · /etc/nftables.conf (FORWARD)">
          {
            'chain FORWARD {\n    type filter hook forward priority filter; policy drop;\n    ct state established,related accept\n    meta ipsec exists ip saddr 172.16.10.0/24 ip daddr 192.168.10.0/24 accept\n    iifname "ens34" oifname "ens33" accept\n    iifname "ens33" oifname "ens34" tcp dport { 80, 443 } accept\n    iifname "ens33" oifname "ens34" udp dport 53 accept\n}'
          }
        </CodeBlock>
      </AnalysisSection>

      <AnalysisSection id="branch-dns" number="04" title="지사용 DNS 응답">
        <p className={paragraphStyle}>
          ns는 BIND 9 View로 내부와 외부에 다른 주소를 알려 줍니다. 터널을
          연결한 뒤에도 지사에는 외부 주소인 210.110.10.1이 돌아와, 내부 View에
          지사 네트워크를 추가했습니다. 이제 지사 PC도 www.test.com을
          192.168.10.1로 받습니다.
        </p>
        <ProjectScreenshot
          src={`${imagePath}/dns-view.png`}
          width={716}
          height={270}
          alt="Client2의 nslookup에서 www.test.com 응답 주소가 210.110.10.1에서 192.168.10.1로 바뀐 화면"
          caption="Client2의 조회 결과 · 변경 전 210.110.10.1, 변경 후 192.168.10.1"
        />
      </AnalysisSection>

      <AnalysisSection
        id="encryption-verification"
        number="05"
        title="암호화 확인"
      >
        <p className={paragraphStyle}>
          지사에서 본사로 핑을 보내며 R2에서 패킷을 캡처하니 ESP 패킷으로
          보였습니다. ICMP만 골라 캡처했을 때는 한 건도 잡히지 않았습니다. ESP의
          SPI(cb06b5ff, c0650b40)도 R1의 터널 정보와 같아 이 터널로 오간
          통신임을 확인했습니다.
        </p>
        <div className="min-w-0 space-y-4">
          <ProjectScreenshot
            src={`${imagePath}/isp-esp.png`}
            width={1648}
            height={496}
            alt="R2의 tcpdump에서 SPI cb06b5ff와 c0650b40인 ESP 패킷이 양방향으로 오가는 화면"
            caption="R2에서 캡처한 ESP 패킷"
          />
          <ProjectScreenshot
            src={`${imagePath}/isp-icmp.png`}
            width={1400}
            height={252}
            alt="R2에서 ICMP만 캡처한 tcpdump 결과에 0 packets captured가 표시된 화면"
            caption="R2의 ICMP 캡처 결과 · 0건"
          />
        </div>
      </AnalysisSection>

      <DetailSection
        id="troubleshooting-heading"
        label="Troubleshooting"
        title="문제 해결 과정"
        titleClassName="text-2xl sm:text-3xl"
      >
        <Troubleshooting cases={troubleshootingCases} />
      </DetailSection>

      <DetailSection
        id="next-heading"
        label="Next"
        title="남은 과제"
        titleClassName="text-2xl sm:text-3xl"
      >
        <ul className="mt-8 list-disc space-y-4 pl-5 leading-7 text-zinc-700 marker:text-zinc-500 dark:text-zinc-300 dark:marker:text-zinc-400">
          <li>사전 공유 키 인증을 인증서 인증으로 바꾸기</li>
          <li>ipsec.conf 설정을 swanctl 방식으로 옮기기</li>
        </ul>
      </DetailSection>
    </div>
  );
}
