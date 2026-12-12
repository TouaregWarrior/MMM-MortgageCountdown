module.exports = {
  modules: [
{
    module: "MMM-MortgageCountdown",
    position: "top_right",
    config: {
        width: "450px",
        lastPaymentDate: "2033-01-01",
        nextSwitchDate: "2027-01-01",
        originalCompletionDate: "2038-08-30",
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
    }
},
  ]
};
