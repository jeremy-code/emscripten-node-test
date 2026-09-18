import mainFactory from "../dist/main.js";

const main = async () => {
  for (let i = 0; i < 5; i++) {
    const mainModule = await mainFactory();

    console.log(mainModule._add(1, 232));
    console.log(mainModule._create_image());
  }
};

main();
