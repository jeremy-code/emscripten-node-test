Module["instantiateWasm"] = async (imports, successCallback) => {
  wasmBinaryFile ??= findWasmBinary();
  var url = require("node:url");
  var stream = require("node:stream");
  var nodeBinaryFile =
    isFileURI(wasmBinaryFile) ?
      url.fileURLToPath(wasmBinaryFile)
    : wasmBinaryFile;
  var response = new Response(
    stream.Readable.toWeb(fs.createReadStream(nodeBinaryFile)),
    {
      headers: { "Content-Type": "application/wasm" },
    },
  );
  const { instance, module } = await WebAssembly.instantiateStreaming(
    response,
    imports,
  );
  successCallback(instance, module);
};
