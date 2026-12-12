/* MagicMirror² module MMM-MortgageCountdown
 * By TouaregWarrior — MIT Licensed. Version 2.1.0
 */
Module.register("MMM-MortgageCountdown", {
    defaults: {
        width: "450px",
        lastPaymentDate: "2030-01-01",
        nextSwitchDate: "2026-04-01",
        originalCompletionDate: "2032-01-01",
        paymentDay: 1,
        updateInterval: 900000,
        paymentsRedThreshold: 100,
        paymentsYellowThreshold: 50,
        switchRedThreshold: 6,
        switchYellowThreshold: 12,
        redColor: "red",
        yellowColor: "yellow",
        greenColor: "green",
        showCompletionMessage: true,
        completionMessage: "Scheduled final payment date passed"
    },
    getStyles() { return ["MMM-MortgageCountdown.css"]; },
    parseDate(value) {
        if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
        const d = new Date(value + "T00:00:00Z");
        return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === value ? d : null;
    },
    today() {
        const d = new Date();
        return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    },
    monthIndex(d) { return d.getUTCFullYear() * 12 + d.getUTCMonth(); },
    wholeMonths(a, b) {
        const n = this.monthIndex(b) - this.monthIndex(a);
        const last = new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth() + 1, 0)).getUTCDate();
        return Math.max(0, n - Number(b.getUTCDate() < Math.min(a.getUTCDate(), last)));
    },
    paymentCount(today, end, day) {
        if (today > end) return 0;
        const last = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + 1, 0)).getUTCDate();
        const due = Math.min(day, last);
        const months = this.monthIndex(end) - this.monthIndex(today);
        // Final payment is explicitly scheduled on end, not the recurring payment day.
        return months === 0 ? 1 : months + 1 - Number(today.getUTCDate() > due);
    },
    settings() {
        const c = this.config;
        const integer = (key, min, max) => Number.isInteger(c[key]) && c[key] >= min && c[key] <= max ? c[key] : this.defaults[key];
        let pr = integer("paymentsRedThreshold", 1, 100000), py = integer("paymentsYellowThreshold", 0, 99999);
        let sr = integer("switchRedThreshold", 0, 99999), sy = integer("switchYellowThreshold", 1, 100000);
        if (py >= pr) { pr = 100; py = 50; }
        if (sr >= sy) { sr = 6; sy = 12; }
        return { day: integer("paymentDay", 1, 31), interval: integer("updateInterval", 1000, 2147483647), pr, py, sr, sy };
    },
    start() { this.resume(); },
    suspend() { clearTimeout(this.refreshTimer); this.refreshTimer = null; },
    resume() { this.suspend(); this.updateDom(); this.scheduleRefresh(); },
    scheduleRefresh() {
        const now = new Date(), midnight = new Date(now);
        midnight.setHours(24, 0, 0, 0);
        this.refreshTimer = setTimeout(() => { this.updateDom(); this.scheduleRefresh(); }, Math.min(this.settings().interval, midnight - now + 50));
    },
    rows(today = this.today()) {
        const c = this.config, s = this.settings();
        const end = this.parseDate(c.lastPaymentDate), next = this.parseDate(c.nextSwitchDate), original = this.parseDate(c.originalCompletionDate);
        const count = end ? this.paymentCount(today, end, s.day) : null;
        const months = next ? this.wholeMonths(today, next) : null;
        const delta = end && original ? this.monthIndex(original) - this.monthIndex(end) : null;
        const status = end && original ? Math.sign(original - end) : null;
        const payment = count === null ? ["Payments remaining:", "Invalid date", "red"] : ["Payments remaining:", String(count), count >= s.pr ? "red" : count >= s.py ? "yellow" : "green"];
        const deal = !next ? ["Months to next switch:", "Invalid date", "red"] : ["Months to next switch:", next < today ? "Deal expired" : +next === +today ? "Due today" : String(months), months <= s.sr ? "red" : months <= s.sy ? "yellow" : "green"];
        const schedule = status === null ? ["Schedule:", "Invalid date", "red"] : status === 0 ? ["Schedule:", "On schedule", "neutral"] : [status > 0 ? "Paying off early by (months):" : "Payoff behind by (months):", String(Math.abs(delta)), status > 0 ? "green" : "red"];
        return { rows: [payment, deal, schedule], complete: end && today > end };
    },
    getDom() {
        const wrapper = document.createElement("div"); wrapper.className = "mortgage-countdown";
        const raw = String(this.config.width ?? "").trim();
        const pixels = parseFloat(raw);
        const width = /^\d+(?:\.\d+)?(?:px)?$/i.test(raw) && Number.isFinite(pixels) && pixels > 0
            ? pixels + "px" : this.defaults.width;
        const applyWidth = host => {
            if (host) Object.assign(host.style, { width, maxWidth: "100%" });
        };
        applyWidth(wrapper);
        applyWidth(document.getElementById(this.identifier));
        requestAnimationFrame(() => applyWidth(wrapper.closest(".module")));
        const result = this.rows();
        const table = document.createElement("table"); table.className = "mortgage-table";
        for (const [label, value, color] of result.rows) {
            const row = table.insertRow();
            row.insertCell().textContent = label;
            const cell = row.insertCell(); cell.textContent = value; cell.className = "mortgage-value mortgage-" + color;
            if (color !== "neutral") {
                const custom = this.config[color + "Color"];
                if (typeof custom === "string" && CSS.supports("color", custom)) cell.style.color = custom;
            }
        }
        wrapper.appendChild(table);
        if (result.complete && this.config.showCompletionMessage === true) {
            const message = document.createElement("div"); message.className = "mortgage-complete";
            message.textContent = typeof this.config.completionMessage === "string" ? this.config.completionMessage : this.defaults.completionMessage;
            wrapper.appendChild(message);
        }
        return wrapper;
    }
});
