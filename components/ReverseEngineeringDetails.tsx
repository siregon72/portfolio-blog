import type { ReactNode } from "react";
import { AnalysisSection, CodeBlock } from "@/components/CaseStudy";
import { ArrowDown } from "lucide-react";
import { ProjectScreenshot } from "@/components/ProjectScreenshot";
import type { Locale } from "@/lib/i18n";
import { DetailSection } from "@/components/DetailSection";
import { ExternalLink } from "@/components/ExternalLink";
import {
  Troubleshooting,
  type TroubleshootingCase,
} from "@/components/Troubleshooting";

const imagePath = "/projects/2048-reverse-engineering";
const paragraphStyle = "leading-7 text-zinc-600 dark:text-zinc-400";

const content = {
  ko: {
    structureTitle: "프로그램 구조 분석",
    structureIntro:
      "IDA를 이용해 main부터 게임의 입력 처리와 이동 로직을 추적했습니다.",
    inputLabel: "입력 → 이동 함수",
    moveLeft:
      "moveLeft는 보드를 회전한 뒤 moveUp을 재사용하고, 다시 회전해 원래 방향으로 되돌리는 구조였습니다.",
    mainAlt:
      "IDA의 main 디컴파일과 slideArray, rotateBoard, 방향별 이동 함수 목록",
    mainCaption: "입력 처리와 방향별 이동 함수 추적 · main",
    inputAlt:
      "switch 문에서 w, a, s, d 입력을 각 방향의 이동 함수와 연결하는 코드",
    inputCaption: "W / A / S / D 입력 분기",
    moveLeftAlt:
      "moveLeft에서 rotateBoard와 moveUp을 호출한 뒤 보드를 다시 회전하는 코드",
    moveLeftCaption: "moveLeft의 rotateBoard / moveUp 재사용",

    scoreTitle: "타일 병합 및 점수 로직 분석",
    scoreIntro:
      "이동 함수를 따라 실제 타일 이동과 병합을 처리하는 slideArray까지 확인했습니다.",
    scoreLabel: "C · 점수 계산식",
    scoreExplanation:
      "타일은 숫자 자체 대신 2의 지수로 저장됩니다. 병합 시 지수를 1 늘리고, 1 << n으로 실제 타일 값과 획득 점수를 계산합니다.",
    exponentLabel: "저장된 지수 → 타일 값",
    slideAlt:
      "심볼 제거 후 slideArray 후보인 sub_100000AC0에서 반복문, 타일 비교와 점수 비트 시프트를 확인한 디컴파일 화면",
    slideCaption: "타일 병합과 점수 계산 로직 · 심볼 제거 후 화면",

    assemblyTitle: "x86-64 Assembly 분석",
    assemblyIntro:
      "Decompiler의 점수 계산식을 실제 x86-64 명령어까지 추적했습니다.",
    shiftLabel: "Assembly · 비트 시프트 부분",
    assemblyExplanation:
      "mov eax, 1로 기준값을 설정하고, shl eax, cl로 1 << n을 계산합니다. 이어지는 add 명령에서 이 값을 점수에 더합니다.",
    assemblyAlt:
      "타일 지수를 늘린 후 mov eax, 1과 shl eax, cl을 수행하고 점수를 더하는 Assembly",
    assemblyCaption: "C 코드와 실제 Assembly 명령 연결",

    strippedTitle: "Stripped Binary 재분석",
    strippedIntro:
      "함수 심볼이 포함된 바이너리로 구조를 이해한 뒤, 심볼을 제거한 실행 파일을 다시 분석했습니다.",
    stripLabel: "분석용 실행 파일 준비",
    strippedInference:
      "함수명이 sub_100000… 형태로 표시되는 상태에서 키 입력, 반복 구조, 함수 호출 관계를 단서로 각 함수의 역할을 추론했습니다.",
    inferenceLabel: "키 입력을 단서로 역할 추론",
    inferenceDiagram: "'w'\n ↓\nsub_100000D60\n ↓\nmoveUp으로 추론",
    evidenceLink: "위의 병합 함수 후보 화면",
    evidence: (link: ReactNode) => (
      <>
        {link}
        에서는 sub_100000AC0의 반복문과 비트 시프트 연산으로 slideArray의 역할을
        확인했습니다.
      </>
    ),
    strippedAlt:
      "함수 이름이 start와 sub_100000… 형태로 표시되는 IDA 함수 목록과 디컴파일 화면",
    strippedCaption: "함수 심볼이 제거된 바이너리에서 기능 재추론",

    patchingTitle: "Binary Patching",
    patchingIntro:
      "점수 계산 명령어의 주소 0x100000B86을 확인하고, 실행 파일의 해당 바이트를 변경했습니다.",
    scoreBefore: "점수 +4",
    scoreAfter: "점수 +8",
    patchingChange:
      "점수 계산의 기준값만 1에서 2로 바꿨습니다. 타일 이동과 병합 규칙은 유지하면서 획득 점수가 2배가 되도록 변경했습니다.",
    patchingMethod:
      "분석용 바이너리를 준비한 이후에는 소스코드를 수정하거나 다시 컴파일하지 않고, 실행 파일을 직접 패치해 동작을 변경했습니다.",
    patchAddressAlt:
      "IDA Assemble instruction 창의 주소 0x100000B86과 패치 전 mov eax, 1 명령어",
    patchAddressCaption: "패치 대상 주소와 원래 명령어 확인",
    patchedGameAlt:
      "패치 후 실행한 2048 게임에서 4 타일과 8 pts 점수가 표시된 화면",
    patchedGameCaption: "바이너리 패치 후 2048 실행 화면",

    troubleshootingTitle: "문제 해결 과정",
    architecture: {
      title: "IDA에서 ARM64 바이너리를 열 수 없음",
      problem:
        "Apple Silicon Mac에서 기본으로 컴파일한 실행 파일을 IDA로 열었지만, 설치된 IDA 버전에서 ARM 프로세서를 지원하지 않아 분석할 수 없었습니다.",
      cause: "clang이 기본적으로 ARM64 Mach-O 실행 파일을 생성하고 있었습니다.",
      solution: "분석용 바이너리를 x86-64 아키텍처로 다시 컴파일했습니다.",
      compileLabel: "x86-64 분석용 바이너리 컴파일",
      result:
        "그 결과 IDA에서 정상적으로 x86-64 Assembly를 분석할 수 있었습니다.",
    },
    wrongPatch: {
      title: "잘못된 위치를 패치해 의도와 다른 동작 발생",
      problem:
        "점수를 변경하기 위해 기계어 패턴을 검색해 수정했지만, 점수가 아니라 타일 병합 결과 자체가 달라지는 문제가 발생했습니다.",
      cause:
        "같은 형태의 기계어 패턴이 여러 위치에 존재해 점수 계산 코드가 아닌 다른 연산을 수정했습니다.",
      solution:
        "단순 바이트 검색 대신 IDA에서 점수 계산 코드를 다시 추적했습니다.",
      targetLabel: "Assembly · 패치 대상 명령어",
      address: (
        <>
          해당 명령의 정확한 주소인{" "}
          <code className="font-mono">0x100000B86</code>을 확인했습니다.
        </>
      ),
    },

    sourceTitle: "출처 및 라이선스",
    originalGame: "원본 게임:",
    author: "작성자:",
    licenseLink: "MIT 라이선스",
    license: (link: ReactNode) => (
      <>
        원본 게임은 {link}로 공개되어 있습니다. 이 페이지는 해당 실행 파일을
        분석하고 패치한 과정을 기록합니다.
      </>
    ),
  },
  en: {
    structureTitle: "Analyzing the program structure",
    structureIntro:
      "I used IDA to trace the game's input handling and movement logic, starting from main.",
    inputLabel: "Input → Movement functions",
    moveLeft:
      "moveLeft rotated the board, reused moveUp, and then rotated the board again to restore its original orientation.",
    mainAlt:
      "Decompiled main in IDA and a list of functions including slideArray, rotateBoard and the movement functions for each direction",
    mainCaption:
      "Tracing input handling and movement functions for each direction · main",
    inputAlt:
      "Code in a switch statement that maps w, a, s and d inputs to the movement function for each direction",
    inputCaption: "W / A / S / D input branches",
    moveLeftAlt:
      "Code in moveLeft that calls rotateBoard and moveUp, then rotates the board again",
    moveLeftCaption: "moveLeft reusing rotateBoard / moveUp",

    scoreTitle: "Analyzing tile merging and scoring logic",
    scoreIntro:
      "I followed the movement functions to slideArray, which handles the actual movement and merging of tiles.",
    scoreLabel: "C · Score calculation",
    scoreExplanation:
      "Tiles are stored as exponents of 2 instead of the numbers themselves. When tiles merge, the exponent increases by 1, and 1 << n gives the actual tile value and the points awarded.",
    exponentLabel: "Stored exponent → Tile value",
    slideAlt:
      "Decompiled view after stripping symbols, showing loops, tile comparisons and score bit shifts in sub_100000AC0, a candidate for slideArray",
    slideCaption:
      "Tile merging and score calculation logic · After stripping symbols",

    assemblyTitle: "Analyzing x86-64 assembly",
    assemblyIntro:
      "I traced the decompiler's score calculation to the actual x86-64 instructions.",
    shiftLabel: "Assembly · Bit shift",
    assemblyExplanation:
      "mov eax, 1 sets the base value, and shl eax, cl calculates 1 << n. The following add instruction adds this value to the score.",
    assemblyAlt:
      "Assembly that increments the tile exponent, executes mov eax, 1 and shl eax, cl, and adds to the score",
    assemblyCaption: "Connecting C code to actual assembly instructions",

    strippedTitle: "Reanalyzing the stripped binary",
    strippedIntro:
      "After understanding the structure from a binary that included function symbols, I analyzed the executable again with the symbols removed.",
    stripLabel: "Prepare executable for analysis",
    strippedInference:
      "With function names displayed in the form sub_100000…, I inferred the role of each function from key inputs, loops and function call relationships.",
    inferenceLabel: "Inferring a role from key input",
    inferenceDiagram: "'w'\n ↓\nsub_100000D60\n ↓\nInferred as moveUp",
    evidenceLink: "screenshot of the candidate merge function above",
    evidence: (link: ReactNode) => (
      <>
        In the {link}, I confirmed the role of slideArray from the loops and bit
        shift operations in sub_100000AC0.
      </>
    ),
    strippedAlt:
      "IDA function list and decompiled view with function names shown as start and in the form sub_100000…",
    strippedCaption:
      "Inferring functionality again from a binary with function symbols removed",

    patchingTitle: "Binary Patching",
    patchingIntro:
      "I identified 0x100000B86 as the address of the score calculation instruction and changed the corresponding bytes in the executable.",
    scoreBefore: "Score +4",
    scoreAfter: "Score +8",
    patchingChange:
      "I only changed the base value for the score calculation from 1 to 2. This doubled the points awarded while keeping the tile movement and merging rules the same.",
    patchingMethod:
      "After preparing the binary for analysis, I changed its behavior by patching the executable directly, without editing the source code or recompiling.",
    patchAddressAlt:
      "IDA Assemble instruction window showing address 0x100000B86 and the original mov eax, 1 instruction before patching",
    patchAddressCaption:
      "Checking the target address and original instruction before patching",
    patchedGameAlt:
      "The patched 2048 game running and showing a 4 tile and a score of 8 pts",
    patchedGameCaption: "Running 2048 after the binary patch",

    troubleshootingTitle: "Problems and solutions",
    architecture: {
      title: "Unable to open the ARM64 binary in IDA",
      problem:
        "I opened an executable compiled with the default settings on an Apple Silicon Mac in IDA, but I could not analyze it because the installed version of IDA did not support ARM processors.",
      cause: "clang was generating ARM64 Mach-O executables by default.",
      solution:
        "I recompiled the binary for analysis to target the x86-64 architecture.",
      compileLabel: "Compile x86-64 binary for analysis",
      result:
        "As a result, I was able to analyze the x86-64 assembly in IDA as expected.",
    },
    wrongPatch: {
      title: "Patching the wrong location caused unintended behavior",
      problem:
        "To change the score, I searched for a machine code pattern and modified it, but this changed the tile merging result itself instead of the score.",
      cause:
        "The same machine code pattern existed in several locations, so I modified an operation other than the score calculation code.",
      solution:
        "Instead of doing a simple byte search, I traced the score calculation code again in IDA.",
      targetLabel: "Assembly · Instructions to patch",
      address: (
        <>
          I confirmed that the exact address of these instructions was{" "}
          <code className="font-mono">0x100000B86</code>.
        </>
      ),
    },

    sourceTitle: "Source and license",
    originalGame: "Original game:",
    author: "Author:",
    licenseLink: "MIT License",
    license: (link: ReactNode) => (
      <>
        The original game is released under the {link}. This page documents the
        process of analyzing and patching its executable.
      </>
    ),
  },
} satisfies Record<Locale, unknown>;

function getTroubleshootingCases(locale: Locale) {
  const t = content[locale];
  const { architecture, wrongPatch } = t;

  return [
    {
      title: architecture.title,
      problem: architecture.problem,
      cause: architecture.cause,
      solution: (
        <>
          <p>{architecture.solution}</p>
          <CodeBlock label={architecture.compileLabel}>
            {"clang -arch x86_64 -O0 2048.c -o 2048_x86"}
          </CodeBlock>
          <p>{architecture.result}</p>
        </>
      ),
    },
    {
      title: wrongPatch.title,
      problem: wrongPatch.problem,
      cause: wrongPatch.cause,
      solution: (
        <>
          <p>{wrongPatch.solution}</p>
          <CodeBlock label={t.scoreLabel}>
            {"*score += 1 << ++array[t];"}
          </CodeBlock>
          <CodeBlock label={wrongPatch.targetLabel}>
            {"mov eax, 1\nshl eax, cl"}
          </CodeBlock>
          <p>{wrongPatch.address}</p>
        </>
      ),
    },
  ] satisfies readonly TroubleshootingCase[];
}

export function ReverseEngineeringDetails({ locale }: { locale: Locale }) {
  const t = content[locale];

  return (
    <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-24">
      <AnalysisSection
        id="program-structure"
        number="01"
        title={t.structureTitle}
      >
        <div className="space-y-5">
          <p className={paragraphStyle}>{t.structureIntro}</p>
          <CodeBlock label={t.inputLabel}>
            {"W → moveUp\nA → moveLeft\nS → moveDown\nD → moveRight"}
          </CodeBlock>
          <p className={paragraphStyle}>{t.moveLeft}</p>
        </div>
        <div className="space-y-4">
          <ProjectScreenshot
            locale={locale}
            src={`${imagePath}/main-functions.png`}
            width={3024}
            height={1716}
            alt={t.mainAlt}
            caption={t.mainCaption}
          />
          <div className="grid items-start gap-4 sm:grid-cols-2">
            <ProjectScreenshot
              locale={locale}
              src={`${imagePath}/input-mapping.png`}
              width={954}
              height={1122}
              alt={t.inputAlt}
              caption={t.inputCaption}
            />
            <ProjectScreenshot
              locale={locale}
              src={`${imagePath}/move-left.png`}
              width={1040}
              height={402}
              alt={t.moveLeftAlt}
              caption={t.moveLeftCaption}
            />
          </div>
        </div>
      </AnalysisSection>

      <AnalysisSection id="score-logic" number="02" title={t.scoreTitle}>
        <div className="space-y-5">
          <p className={paragraphStyle}>{t.scoreIntro}</p>
          <CodeBlock label={t.scoreLabel}>
            {"*score += 1 << ++array[t];"}
          </CodeBlock>
          <p className={paragraphStyle}>{t.scoreExplanation}</p>
          <CodeBlock label={t.exponentLabel}>
            {"1 → 2    2 → 4\n3 → 8    4 → 16"}
          </CodeBlock>
        </div>
        <div id="slide-array-evidence" className="scroll-mt-24">
          <ProjectScreenshot
            locale={locale}
            src={`${imagePath}/slide-array.png`}
            width={1310}
            height={998}
            alt={t.slideAlt}
            caption={t.slideCaption}
          />
        </div>
      </AnalysisSection>

      <AnalysisSection
        id="assembly-analysis"
        number="03"
        title={t.assemblyTitle}
      >
        <div className="space-y-5">
          <p className={paragraphStyle}>{t.assemblyIntro}</p>
          <div className="space-y-3">
            <CodeBlock label="C">{"*score += 1 << ++array[t];"}</CodeBlock>
            <ArrowDown
              aria-hidden="true"
              className="mx-auto size-4 text-zinc-400"
            />
            <CodeBlock label={t.shiftLabel}>
              {"mov eax, 1\nshl eax, cl"}
            </CodeBlock>
          </div>
          <p className={paragraphStyle}>{t.assemblyExplanation}</p>
        </div>
        <ProjectScreenshot
          locale={locale}
          src={`${imagePath}/score-assembly.png`}
          width={808}
          height={852}
          alt={t.assemblyAlt}
          caption={t.assemblyCaption}
        />
      </AnalysisSection>

      <AnalysisSection id="stripped-binary" number="04" title={t.strippedTitle}>
        <div className={locale === "en" ? "min-w-0 space-y-5" : "space-y-5"}>
          <p className={paragraphStyle}>{t.strippedIntro}</p>
          <CodeBlock label={t.stripLabel}>
            {
              "clang -arch x86_64 -O0 2048.c -o 2048_stripped\nstrip 2048_stripped"
            }
          </CodeBlock>
          <p className={paragraphStyle}>{t.strippedInference}</p>
          <CodeBlock label={t.inferenceLabel}>{t.inferenceDiagram}</CodeBlock>
          <p className={paragraphStyle}>
            {t.evidence(
              <a
                href="#slide-array-evidence"
                className="rounded-sm underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t.evidenceLink}
              </a>,
            )}
          </p>
        </div>
        <ProjectScreenshot
          locale={locale}
          src={`${imagePath}/stripped-main.png`}
          width={3014}
          height={1722}
          alt={t.strippedAlt}
          caption={t.strippedCaption}
        />
      </AnalysisSection>

      <AnalysisSection id="binary-patching" number="05" title={t.patchingTitle}>
        <div className="space-y-5">
          <p className={paragraphStyle}>{t.patchingIntro}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <PatchCard
              label="Before"
              instruction="mov eax, 1"
              score={t.scoreBefore}
            />
            <PatchCard
              label="After"
              instruction="mov eax, 2"
              score={t.scoreAfter}
            />
          </div>
          <p className={paragraphStyle}>{t.patchingChange}</p>
          <p className={paragraphStyle}>{t.patchingMethod}</p>
        </div>
        <div className="space-y-4">
          <ProjectScreenshot
            locale={locale}
            src={`${imagePath}/patch-address.png`}
            width={1052}
            height={358}
            alt={t.patchAddressAlt}
            caption={t.patchAddressCaption}
          />
          <ProjectScreenshot
            locale={locale}
            src={`${imagePath}/patched-game.png`}
            width={448}
            height={472}
            alt={t.patchedGameAlt}
            caption={t.patchedGameCaption}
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

      <section
        aria-labelledby="source-license-heading"
        className="border-t border-zinc-200 pt-6 text-sm leading-7 text-zinc-500 dark:border-zinc-800 dark:text-zinc-400"
      >
        <h2
          id="source-license-heading"
          className="font-medium text-zinc-700 dark:text-zinc-300"
        >
          {t.sourceTitle}
        </h2>
        <p className="mt-2">
          {t.originalGame}{" "}
          <ExternalLink
            href="https://github.com/mevdschee/2048.c"
            className="rounded-sm underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            mevdschee/2048.c
          </ExternalLink>{" "}
          · {t.author} Maurits van der Schee
        </p>
        <p>
          {t.license(
            <ExternalLink
              href="https://github.com/mevdschee/2048.c/blob/master/LICENSE"
              className="rounded-sm underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t.licenseLink}
            </ExternalLink>,
          )}
        </p>
      </section>
    </div>
  );
}

function PatchCard({
  label,
  instruction,
  score,
}: {
  label: string;
  instruction: string;
  score: string;
}) {
  return (
    <div className="min-w-0 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
      <p className="text-xs text-zinc-500 dark:text-zinc-400">{label}</p>
      <code className="mt-3 block font-mono text-sm">{instruction}</code>
      <p className="mt-4 font-mono text-sm text-zinc-600 dark:text-zinc-400">
        2 + 2 → 4
      </p>
      <p className="mt-1 text-sm">{score}</p>
    </div>
  );
}
