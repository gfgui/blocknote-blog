"use client";

import dynamic from "next/dynamic";

export const Editor = dynamic(() => import("./editor"), { ssr: false });

export const EditorView = dynamic(() => import("./editor-view"), { ssr: false });