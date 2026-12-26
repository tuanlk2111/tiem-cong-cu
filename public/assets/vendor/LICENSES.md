# Giấy phép của phần AI

- `ai.min.mjs`: gói gộp @huggingface/transformers 4.3.2 (Apache-2.0, © Hugging Face) và onnxruntime-web (MIT, © Microsoft).
- `ort-wasm-simd-threaded*.{mjs,wasm}`: onnxruntime-web 1.31.0-dev.20260914 (MIT, © Microsoft).
- `realesr-general-x4v3.onnx`: Real-ESRGAN, © 2021 Xintao Wang, BSD 3-Clause (toàn văn bên dưới). Bản ONNX: huggingface.co/CoderViking/realesr-general-x4v3-onnx.

Tải từ Hugging Face lúc chạy, khóa theo commit trong `src/ai-worker.js`:

- ISNet general use (xuebinqin/DIS), Apache-2.0.
- PhoWhisper base/small (VinAI), BSD 3-Clause.
- Whisper base (OpenAI), Apache-2.0.

## BSD 3-Clause (Real-ESRGAN)

Copyright (c) 2021, Xintao Wang. All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
