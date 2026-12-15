import { useRef, useState, type ReactNode } from "react";
import { Input, type InputProps } from "./Input";
import { Textarea } from "./Textarea";
import { Button } from "../Button";
import styles from "./Input.demo.module.css";

type Size = NonNullable<InputProps["size"]>;
const SIZES: Size[] = ["sm", "md", "lg"];

export default function InputDemo() {
  return (
    <div className={styles.demo}>
      <Section
        title="Uncontrolled vs Controlled"
        description="같은 Input이지만 값의 주인이 다릅니다."
      >
        <div className={styles.grid}>
          <Uncontrolled />
          <Controlled />
        </div>
      </Section>

      <Section
        title="Size"
        description="크기(size)별 Input입니다. 높이가 Button과 같아서 나란히 두어도 줄이 맞습니다."
      >
        {SIZES.map((s) => (
          <div key={s} className={styles.row}>
            <span className={styles.rowTitle}>{s}</span>
            <Input size={s} placeholder={`size = "${s}"`} />
            <Button size={s} variant="contained">
              검색
            </Button>
          </div>
        ))}
      </Section>

      <Section
        title="Label · Message · Error"
        description="라벨을 누르면 입력칸에 포커스됩니다. message와 error를 같이 주면 error가 우선합니다."
      >
        <div className={styles.grid}>
          <Input label="label" placeholder="아이디" />
          <Input
            label="message"
            message="한글, 영문 대/소문자를 사용해 주세요."
            placeholder="이름"
          />
          <Input
            label="error"
            placeholder="아이디"
            error="이미 사용 중인 아이디입니다."
            defaultValue="example"
          />
          <WithMessageAndError />
        </div>
      </Section>

      <Section title="Disabled">
        <div className={styles.grid}>
          <Input label="비어 있음" disabled placeholder="disabled" />
          <Input label="값 있음" disabled defaultValue="수정할 수 없음" />
        </div>
      </Section>

      <Section
        title="ref"
        description="React 19에서는 ref도 일반 prop이라 forwardRef 없이 내부 <input>까지 전달됩니다."
      >
        <Focus />
      </Section>

      <Section title="Textarea">
        <div className={styles.grid}>
          <Textarea label="기본" placeholder="세로로만 늘릴 수 있습니다." />
          <Textarea
            label="message + 글자 수"
            message="200자 이내로 적어주세요."
            showCount
            maxLength={200}
          />
          <Textarea
            label="error"
            error="내용을 입력해주세요."
            showCount
            maxLength={200}
          />
          <Textarea label="disabled" disabled defaultValue="수정할 수 없음" />
        </div>
      </Section>

      <Section
        title="Textarea 글자 수"
        description="Uncontrolled는 안에서 세고, Controlled는 부모의 value를 셉니다."
      >
        <div className={styles.grid}>
          <Textarea
            label="Uncontrolled (defaultValue)"
            defaultValue="안녕하세요"
            showCount
            maxLength={50}
          />
          <ClearableTextarea />
        </div>
      </Section>
    </div>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
      <div className={styles.children}>{children}</div>
    </section>
  );
}

function Uncontrolled() {
  const ref = useRef<HTMLInputElement>(null);
  const [read, setRead] = useState<string | null>(null);
  return (
    <div className={styles.col}>
      <Input
        ref={ref}
        label="Uncontrolled (defaultValue)"
        message="값은 DOM이 기억합니다. 필요할 때 ref로 읽습니다."
        defaultValue={"hello"}
      />
      <div className={styles.row}>
        <Button
          size="sm"
          variant="outlined"
          onClick={() => setRead(ref.current?.value ?? "")}
        >
          값 읽기
        </Button>
        <p className={styles.value}>
          {read === null ? "버튼을 눌러야 알 수 있음" : `"${read}"`}
        </p>
      </div>
    </div>
  );
}

function Controlled() {
  const [text, setText] = useState("hello");

  return (
    <div className={styles.col}>
      <Input
        label="Controlled (value)"
        message="값은 state가 기억합니다. 입력할 때마다 바로 알 수 있습니다."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className={styles.row}>
        <Button size="sm" variant="outlined" onClick={() => setText("")}>
          비우기
        </Button>
        <p className={styles.value}>{`"${text}"`}</p>
      </div>
    </div>
  );
}

function WithMessageAndError() {
  const [name, setName] = useState("example123");
  const [isFocused, setIsFocused] = useState(false);

  const isValid = name === "" || /^[가-힣A-Za-z\s]+$/.test(name);
  const error =
    !isFocused && !isValid
      ? "한글, 영문 대/소문자를 사용해 주세요."
      : undefined;

  function handleBlur() {
    setName(name.trim());
    setIsFocused(false);
  }

  return (
    <Input
      label="Message + Error"
      placeholder="이름"
      message="이름을 입력해 주세요."
      error={error}
      value={name}
      onChange={(e) => setName(e.target.value)}
      onFocus={() => setIsFocused(true)}
      onBlur={handleBlur}
    />
  );
}

function Focus() {
  const ref = useRef<HTMLInputElement>(null);

  return (
    <div className={styles.row}>
      <Input ref={ref} placeholder="버튼을 누르면 여기로" />
      <Button variant="contained" onClick={() => ref.current?.focus()}>
        포커스
      </Button>
    </div>
  );
}

function ClearableTextarea() {
  const [text, setText] = useState("처음부터 값이 있어요");

  return (
    <div className={styles.col}>
      <Textarea
        label="Controlled (value)"
        value={text}
        onChange={(e) => setText(e.target.value)}
        showCount
        maxLength={50}
      />
      <div>
        <Button size="sm" variant="outlined" onClick={() => setText("")}>
          비우기
        </Button>
      </div>
    </div>
  );
}
