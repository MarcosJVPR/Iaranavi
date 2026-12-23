"use client";

import dynamic from "next/dynamic";

/** three.js needs the browser: the viewer page renders on the client only. */
export const ViewerPageLoader = dynamic(() => import("./ViewerPage").then((m) => m.ViewerPage), { ssr: false });
