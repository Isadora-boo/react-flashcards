import { useState } from "react";

const flashcards = [
  {
    id: 1,
    topic: "3.0 Basic Organization",
    question: "What are the three building blocks of a Von Neumann computer?",
    answer: "CPU (core of the computer; all computation done here), Memory (stores the program and data), and I/O (means of entering data and getting results)."
  },
  {
    id: 2,
    topic: "3.1 Computation & Control",
    question: "What four units make up the datapath (computation part) of a CPU?",
    answer: "1. ALU – performs arithmetic and logic operations\n2. Registers – hold variables and intermediary results\n3. Control Unit – coordinates all system activities\n4. Bus – interconnections between the units"
  },
  {
    id: 3,
    topic: "3.2 CPU & Accumulator",
    question: "What is the accumulator, and why is it important?",
    answer: "The accumulator is the register in which intermediate arithmetic and logic results are stored. Without it, every calculation result would have to be written to (slower) main memory and read back before the next operation."
  },
  {
    id: 4,
    topic: "3.3 ALU",
    question: "How does the ALU handle an addition operation?",
    answer: "One number is placed in a general-purpose register and the other in another general-purpose register. The ALU performs the addition and places the result in the accumulator, which is then stored in the cache location reserved by the program."
  },
  {
    id: 5,
    topic: "3.4 Registers",
    question: "What is the role of the Instruction Pointer (CIR)?",
    answer: "It specifies the memory location of the next instruction to be executed. After loading an instruction into the Instruction Register, the pointer is incremented by one address to point to the next instruction."
  },
  {
    id: 6,
    topic: "3.4 Registers",
    question: "What is the Memory Address Register (MAR)?",
    answer: "The MAR is the CPU register that stores the memory address from which data will be fetched to the CPU, or the address to which data will be sent and stored. It holds the memory location of data that needs to be accessed."
  },
  {
    id: 7,
    topic: "3.4 Registers",
    question: "What is the Memory Data Register (MDR) and why is it described as a 'two-way' register?",
    answer: "The MDR stores data being transferred to/from immediate access storage. It is two-way because: when fetching from memory, data flows from memory → MDR → CPU; when writing, data flows from CPU register → MDR → memory."
  },
  {
    id: 8,
    topic: "3.5 8086 Microprocessor",
    question: "What are the key specs of the Intel 8086 microprocessor?",
    answer: "Designed by INTEL in 1976. It is a 16-bit, 40-pin microprocessor with 20 address lines and storage up to 1MB. Modes: Minimum Mode (multiple processors) and Maximum Mode (single processor)."
  },
  {
    id: 9,
    topic: "3.5.1 Register Types",
    question: "What are the four categories of registers in the 8086 microprocessor?",
    answer: "1. General Purpose Registers\n2. Segment Registers\n3. Special Purpose Registers\n4. Flag Registers"
  },
  {
    id: 10,
    topic: "3.5.2 General Purpose Registers",
    question: "What are the four general-purpose register pairs in the 8086 and their primary functions?",
    answer: "AX (Accumulator) – stores operands for ALU operations\nBX (Base) – holds base address of memory location\nCX (Counter) – holds loop counters and shift/rotate data\nDX (Data) – stores MSB of 32-bit multiply/divide results; also used for I/O"
  },
  {
    id: 11,
    topic: "3.5.3 Segment Registers",
    question: "Name the four segment registers and their functions.",
    answer: "CS (Code Segment) – address of memory where the program is stored\nDS (Data Segment) – stores frequently used program data\nSS (Stack Segment) – stores address/data during subprogram execution\nES (Extra Segment) – holds extra data by providing an additional data segment"
  },
  {
    id: 12,
    topic: "3.5.4 Special Purpose Registers",
    question: "Name the five special-purpose registers in the 8086 and their roles.",
    answer: "SP (Stack Pointer) – holds topmost address of the stack\nBP (Base Pointer) – stores the base address of memory\nSI (Source Index) – stores offset address of the source\nDI (Destination Index) – stores offset address of the destination\nIP (Instruction Pointer) – holds address of the next instruction to execute"
  },
  {
    id: 13,
    topic: "3.5.5 Flag Register",
    question: "What is the Flag Register and how is it classified?",
    answer: "A 16-bit register (set of flip-flops) with 9 flags, also called the status register. It is classified into: Conditional Flags (hold ALU operation results) and Control Flags (control specific processor operations)."
  },
  {
    id: 14,
    topic: "3.5.5 Conditional Flags",
    question: "List and briefly define the six conditional flags in the 8086.",
    answer: "CF (Carry) – set when carry produced in MSB\nAF (Auxiliary Carry) – set when carry generated in 4th bit from LSB\nPF (Parity) – set when result has even parity\nZF (Zero) – set when result is zero\nSF (Sign) – set when result is negative\nOF (Overflow) – set when result exceeds register capacity"
  },
  {
    id: 15,
    topic: "3.5.5 Control Flags",
    question: "List and briefly define the three control flags in the 8086.",
    answer: "TF (Trap) – when set, processor executes program all at once; when reset, executes step-by-step\nIF (Interrupt) – set enables maskable interrupts; reset disables them\nDF (Direction) – controls direction of bit access in memory (high→low or low→high)"
  }
];

export default function Flashcards() {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(new Set());
  const [filter, setFilter] = useState("all"); // "all" | "unknown"

  const deck = filter === "unknown"
    ? flashcards.filter(c => !known.has(c.id))
    : flashcards;

  const card = deck[current] || null;
  const progress = flashcards.length > 0 ? Math.round((known.size / flashcards.length) * 100) : 0;

  const go = (dir) => {
    setFlipped(false);
    setTimeout(() => {
      setCurrent(prev => {
        const next = prev + dir;
        if (next < 0) return deck.length - 1;
        if (next >= deck.length) return 0;
        return next;
      });
    }, 150);
  };

  const markKnown = () => {
    if (!card) return;
    setKnown(prev => new Set([...prev, card.id]));
    go(1);
  };

  const reset = () => {
    setKnown(new Set());
    setCurrent(0);
    setFlipped(false);
    setFilter("all");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0f0f14",
      fontFamily: "'Georgia', serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "32px 16px",
      color: "#e8e0d4"
    }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{
          fontSize: 11,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "#8b7d6b",
          marginBottom: 6
        }}>IFT 212 · Computer Architecture</div>
        <h1 style={{
          fontSize: 26,
          fontWeight: "normal",
          margin: 0,
          color: "#e8e0d4",
          letterSpacing: "0.02em"
        }}>Chapter 3 Flashcards</h1>
      </div>

      {/* Progress bar */}
      <div style={{ width: "100%", maxWidth: 560, marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#8b7d6b", marginBottom: 6 }}>
          <span>{known.size} of {flashcards.length} mastered</span>
          <span>{progress}%</span>
        </div>
        <div style={{ height: 4, background: "#1e1e28", borderRadius: 2 }}>
          <div style={{
            height: "100%",
            width: `${progress}%`,
            background: "linear-gradient(90deg, #c4a882, #e8c99a)",
            borderRadius: 2,
            transition: "width 0.4s ease"
          }} />
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {["all", "unknown"].map(f => (
          <button key={f} onClick={() => { setFilter(f); setCurrent(0); setFlipped(false); }} style={{
            padding: "6px 18px",
            borderRadius: 20,
            border: filter === f ? "1px solid #c4a882" : "1px solid #2a2a35",
            background: filter === f ? "#c4a882" : "transparent",
            color: filter === f ? "#0f0f14" : "#8b7d6b",
            fontSize: 12,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            cursor: "pointer",
            fontFamily: "inherit"
          }}>
            {f === "all" ? `All (${flashcards.length})` : `To Review (${flashcards.length - known.size})`}
          </button>
        ))}
      </div>

      {/* Card area */}
      {deck.length === 0 ? (
        <div style={{ textAlign: "center", padding: 40 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🎉</div>
          <div style={{ fontSize: 18, color: "#c4a882", marginBottom: 8 }}>All cards mastered!</div>
          <div style={{ fontSize: 14, color: "#8b7d6b", marginBottom: 24 }}>Chapter 3 is locked in.</div>
          <button onClick={reset} style={btnStyle("#c4a882", "#0f0f14")}>Start Over</button>
        </div>
      ) : (
        <>
          {/* Counter */}
          <div style={{ fontSize: 12, color: "#8b7d6b", marginBottom: 14, letterSpacing: "0.1em" }}>
            {current + 1} / {deck.length}
          </div>

          {/* Flip card */}
          <div
            onClick={() => setFlipped(f => !f)}
            style={{
              width: "100%",
              maxWidth: 560,
              minHeight: 240,
              background: flipped ? "#1a1a24" : "#16161f",
              border: `1px solid ${flipped ? "#c4a882" : "#2a2a35"}`,
              borderRadius: 16,
              padding: "28px 32px",
              cursor: "pointer",
              transition: "background 0.25s, border-color 0.25s",
              boxShadow: flipped ? "0 0 40px rgba(196,168,130,0.08)" : "none",
              position: "relative",
              userSelect: "none"
            }}
          >
            {/* Topic badge */}
            <div style={{
              fontSize: 10,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#c4a882",
              marginBottom: 16,
              opacity: 0.8
            }}>{card.topic}</div>

            {/* Face label */}
            <div style={{
              position: "absolute",
              top: 16,
              right: 20,
              fontSize: 10,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: flipped ? "#c4a882" : "#8b7d6b",
              opacity: 0.6
            }}>{flipped ? "Answer" : "Question"}</div>

            {/* Content */}
            <div style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: flipped ? "#e8e0d4" : "#d4c8bc",
              whiteSpace: "pre-line"
            }}>
              {flipped ? card.answer : card.question}
            </div>

            {/* Tap hint */}
            {!flipped && (
              <div style={{
                position: "absolute",
                bottom: 16,
                right: 20,
                fontSize: 11,
                color: "#4a4a5a",
                letterSpacing: "0.1em"
              }}>tap to flip ↩</div>
            )}
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap", justifyContent: "center" }}>
            <button onClick={() => go(-1)} style={navBtn}>← Prev</button>
            <button onClick={markKnown} style={btnStyle("#2a3a2a", "#7dbd7d")} title="Mark as known and go to next">
              ✓ Got it
            </button>
            <button onClick={() => go(1)} style={navBtn}>Next →</button>
          </div>

          {/* Reset link */}
          <button onClick={reset} style={{
            marginTop: 20,
            background: "none",
            border: "none",
            color: "#4a4a5a",
            fontSize: 12,
            cursor: "pointer",
            letterSpacing: "0.1em",
            textDecoration: "underline",
            fontFamily: "inherit"
          }}>Reset progress</button>
        </>
      )}
    </div>
  );
}

const navBtn = {
  padding: "10px 22px",
  borderRadius: 10,
  border: "1px solid #2a2a35",
  background: "transparent",
  color: "#8b7d6b",
  fontSize: 13,
  cursor: "pointer",
  fontFamily: "Georgia, serif",
  letterSpacing: "0.05em"
};

function btnStyle(bg, color) {
  return {
    padding: "10px 26px",
    borderRadius: 10,
    border: "none",
    background: bg,
    color: color,
    fontSize: 13,
    cursor: "pointer",
    fontFamily: "Georgia, serif",
    letterSpacing: "0.05em"
  };
}