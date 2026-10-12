import { requestJson, setStatus, getCurrentUid } from "../utils/api.js";
import { initAccountBar } from "../utils/auth.js";

initAccountBar();

const output = document.querySelector("#json-output");
const statusElement = document.querySelector("#status");

async function loadData() {
    try {
        const data = await requestJson(`/api/jsinject/data?uid=${encodeURIComponent(getCurrentUid())}` , {
            method : "GET",
            headers : {
                "Authorization" : "Bearer ma6ja4yr2oa9hi5v1f9rwfyz0qdwl87cuvfd5cmnax5khg15ih0reyt6hc8n16h89dw4n96nh6t0brcl2fye65741ow7b968bqxlf8nme669xxriq8fc00bkqj3biisa9vc00h2pe9a07bpj0zxs3h8pivewvgvosvunafm8lggz30p6wgekdsc848jiclbi26nmx3ywgq27rnhx7wihwrq3serajnb3gy2qtrh2jf56zp0o65qpal7g005zm246"
            }
        });
        output.textContent = JSON.stringify(data, null, 2);
        setStatus(statusElement, "数据读取成功。", "success");
    } catch (error) {
        output.textContent = "暂无可显示的数据。";
        setStatus(statusElement, error.message, "error");
    }
}

loadData();
