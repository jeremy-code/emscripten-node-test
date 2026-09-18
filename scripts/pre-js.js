Module["instantiateWasm"] = async (imports, successCallback) => {
  wasmBinaryFile ??= findWasmBinary();
  var url = require("node:url");
  var nodeBinaryFile = isFileURI(wasmBinaryFile)
    ? url.fileURLToPath(wasmBinaryFile)
    : wasmBinaryFile;
  var response = fs.openAsBlob(nodeBinaryFile).then(
    (blob) =>
      new Response(blob.stream(), {
        headers: { "Content-Type": "application/wasm" },
      }),
  );
  const { instance, module } = await WebAssembly.instantiateStreaming(
    response,
    imports,
  );
  successCallback(instance, module);
};
