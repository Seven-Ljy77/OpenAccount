import { base_url } from "../main.js"
import { writeFile } from "node:fs/promises";

const outputFile = new URL("../jsinject_data.json", import.meta.url);

async function get_jsinject_data() {
    try {
        const response = await fetch(base_url + "/api/jsinject/data?uid=2" , {
            method : "GET",
            headers : {
                "Authorization" : "Bearer " + "ma6ja4yr2oa9hi5v1f9rwfyz0qdwl87cuvfd5cmnax5khg15ih0reyt6hc8n16h89dw4n96nh6t0brcl2fye65741ow7b968bqxlf8nme669xxriq8fc00bkqj3biisa9vc00h2pe9a07bpj0zxs3h8pivewvgvosvunafm8lggz30p6wgekdsc848jiclbi26nmx3ywgq27rnhx7wihwrq3serajnb3gy2qtrh2jf56zp0o65qpal7g005zm246"
            }
        });

        if(!response.ok)
            throw new Error(response.status);

        const result = await response.json();

        await writeFile(outputFile, `${JSON.stringify(result, null, 2)}\n`, "utf8");
        console.log("JS 注入数据已写入 test/jsinject_data.json");
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}

get_jsinject_data();
