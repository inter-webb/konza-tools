'use client';

import { createContext } from 'react';

/** True inside a tool that has `isFree` in the registry. `ToolPage` sets it. */
export const FreeTool = createContext(false);
