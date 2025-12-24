"use client";
import { createContext, useCallback, useContext, useEffect, useReducer, useRef } from "react";

type Stage = "idle" | "requesting" | "typing" | "done";

type State = {
  idea: string;
  error: string | null;
  loading: boolean;
  fullResult: string | null;
  typedResult: string | null;
  copied: boolean;
  stage: Stage;
};

type Actions =
  | { type: "SET_IDEA"; idea: string }
  | { type: "SET_ERROR"; error: string | null }
  | { type: "SET_LOADING"; loading: boolean }
  | { type: "SET_FULL_RESULT"; fullResult: string | null }
  | { type: "SET_TYPED_RESULT"; typedResult: string | null }
  | { type: "SET_COPIED"; copied: boolean }
  | { type: "SET_STAGE"; stage: Stage }
  | { type: "RESET" };

const initialState: State = {
  idea: "",
  error: null,
  loading: false,
  fullResult: null,
  typedResult: null,
  copied: false,
  stage: "idle",
};

function reducer(state: State, action: Actions): State {
  switch (action.type) {
    case "SET_IDEA":
      return { ...state, idea: action.idea };
    case "SET_ERROR":
      return { ...state, error: action.error };
    case "SET_LOADING":
      return { ...state, loading: action.loading };
    case "SET_FULL_RESULT":
      return { ...state, fullResult: action.fullResult };
    case "SET_TYPED_RESULT":
      return { ...state, typedResult: action.typedResult };
    case "SET_COPIED":
      return { ...state, copied: action.copied };
    case "SET_STAGE":
      return { ...state, stage: action.stage };
    case "RESET":
      return { ...state, error: null, fullResult: null, typedResult: null, copied: false, stage: "idle" };
    default:
      return state;
  }
}

type Ctx = State & {
  setIdea: (idea: string) => void;
  setError: (error: string | null) => void;
  refine: (overrideIdea?: string) => Promise<void>;
  copy: () => Promise<void>;
  skip: () => void;
  reset: () => void;
  ideaInputRef: React.RefObject<HTMLTextAreaElement | null>;
  improvedPromptRef: React.RefObject<HTMLDivElement | null>;
  focusIdeaInput: () => void;
};

const PromptContext = createContext<Ctx | null>(null);

export function PromptProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ideaInputRef = useRef<HTMLTextAreaElement | null>(null);
  const improvedPromptRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    dispatch({ type: "SET_ERROR", error: null });
  }, [state.idea]);

  const startTyping = useCallback((text: string) => {
    if (typingTimer.current) {
      clearTimeout(typingTimer.current);
      typingTimer.current = null;
    }
    let buffer = "";
    dispatch({ type: "SET_TYPED_RESULT", typedResult: buffer });
    dispatch({ type: "SET_STAGE", stage: "typing" });
    let i = 0;
    const step = () => {
      i = i + 1;
      buffer += text[i - 1];
      dispatch({ type: "SET_TYPED_RESULT", typedResult: buffer });
      if (i < text.length) {
        const delay = text[i] === "\n" ? 30 : 12;
        typingTimer.current = setTimeout(step, delay);
      } else {
        dispatch({ type: "SET_STAGE", stage: "done" });
      }
    };
    typingTimer.current = setTimeout(step, 40);
  }, []);

  const refine = useCallback(
    async (overrideIdea?: string) => {
      const idea = (overrideIdea ?? state.idea).trim();
      dispatch({ type: "SET_LOADING", loading: true });
      dispatch({ type: "SET_ERROR", error: null });
      dispatch({ type: "SET_FULL_RESULT", fullResult: null });
      dispatch({ type: "SET_TYPED_RESULT", typedResult: null });
      dispatch({ type: "SET_STAGE", stage: "requesting" });
      setTimeout(() => {
        improvedPromptRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => improvedPromptRef.current?.focus({ preventScroll: true }), 220);
      }, 120);
      try {
        const res = await fetch("/api/improve", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ idea }),
        });
        if (!res.ok) {
          const data: unknown = await res.json().catch(() => ({}));
          const err = (data as { error?: string }).error;
          throw new Error(err || "Unexpected error occurred");
        }
        const data = (await res.json()) as { improvedPrompt: string };
        dispatch({ type: "SET_FULL_RESULT", fullResult: data.improvedPrompt });
        startTyping(data.improvedPrompt);
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Something went wrong";
        dispatch({ type: "SET_ERROR", error: msg });
      } finally {
        dispatch({ type: "SET_LOADING", loading: false });
      }
    },
    [state.idea, startTyping]
  );

  const copy = useCallback(async () => {
    const text = state.fullResult ?? state.typedResult;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      dispatch({ type: "SET_COPIED", copied: true });
      setTimeout(() => dispatch({ type: "SET_COPIED", copied: false }), 900);
    } catch { }
  }, [state.fullResult, state.typedResult]);

  const skip = useCallback(() => {
    if (typingTimer.current) {
      clearTimeout(typingTimer.current);
      typingTimer.current = null;
    }
    if (!state.fullResult) return;
    dispatch({ type: "SET_TYPED_RESULT", typedResult: state.fullResult });
    dispatch({ type: "SET_STAGE", stage: "done" });
  }, [state.fullResult]);

  const reset = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  const focusIdeaInput = useCallback(() => {
    const el = ideaInputRef.current;
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => el.focus(), 150);
  }, []);

  const setIdea = useCallback((idea: string) => dispatch({ type: "SET_IDEA", idea }), []);
  const setError = useCallback((error: string | null) => dispatch({ type: "SET_ERROR", error }), []);

  const value: Ctx = {
    ...state,
    setIdea,
    setError,
    refine,
    copy,
    skip,
    reset,
    ideaInputRef,
    improvedPromptRef,
    focusIdeaInput,
  };

  return <PromptContext.Provider value={value}>{children}</PromptContext.Provider>;
}

export function usePrompt() {
  const ctx = useContext(PromptContext);
  if (!ctx) throw new Error("usePrompt must be used within PromptProvider");
  return ctx;
}
