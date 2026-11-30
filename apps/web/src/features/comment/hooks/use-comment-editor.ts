"use client";

import { useRef, useState } from "react";
import { INITIAL_EDITING_STATE } from "@/features/comment/constants";
import type { EditingState } from "@/features/comment/types";

const useCommentEditor = () => {
  const [editingState, setEditingState] = useState<EditingState>(
    () => INITIAL_EDITING_STATE,
  );
  const formRef = useRef<HTMLDivElement | null>(null);

  const edit = (commentId: string, content: string) => {
    setEditingState({ commentId, content });
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const clear = () => {
    setEditingState(INITIAL_EDITING_STATE);
  };

  return { clear, edit, editingState, formRef };
};

export { useCommentEditor };
