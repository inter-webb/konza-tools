import { env, InferenceSession, Tensor } from 'onnxruntime-web/wasm';

import { SIDE } from './mask';

// Served by us. The browser keeps both after the first use
env.wasm.wasmPaths = {
  wasm: new URL('onnxruntime-web/ort-wasm-simd-threaded.wasm', import.meta.url)
    .href,
};
env.wasm.numThreads = 1; // more need headers that the site does not send

// U-2-Netp, Apache 2.0, from huggingface.co/BritishWerewolf/U-2-Netp (7112208)
const session = fetch(new URL('./u2netp.onnx', import.meta.url))
  .then((response) => {
    if (!response.ok) throw new Error(`Model: ${response.status}`);

    return response.arrayBuffer();
  })
  .then((model) => InferenceSession.create(model));

/** Takes the input of one photo, answers with its scores, or null on failure. */
self.onmessage = async ({ data }: MessageEvent<Float32Array>) => {
  try {
    const model = await session;
    const output = await model.run({
      [model.inputNames[0]!]: new Tensor('float32', data, [1, 3, SIDE, SIDE]),
    });

    // The first output is the best one; the others are steps towards it
    self.postMessage(output[model.outputNames[0]!]!.data);
  } catch {
    self.postMessage(null);
  }
};
