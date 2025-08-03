import { configure } from "./processes/configure";
import { listen } from "./processes/listen";

function run() {
	configure().then(listen).catch((err) => {
		console.error(err);
		process.abort();
	});
}

run();