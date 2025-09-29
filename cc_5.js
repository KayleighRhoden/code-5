const employees = [
{name: " Brooke Rivera " , hourlyRate: 22, hoursWorked: 38 },
{name: " Stacy Chen" , hourlyRate: 18.5 , hoursWorked: 42 },
{name: " Bob Patel " , hourlyRate: 30 , hoursWorked:50},
{name: " Macy Ortiz " , hourlyRate: 16, hoursWorked: 40},
];

const round2 = n => Math.round((n + Number.EPSILON)*100)/100;

function calculateBasePay(rate, hours){
    const baseHours = Math.min(hours, 40);
    return round2 (baseHours * rate);
}

function calculateOvertimePay (rate, hours){
    const overtimeHours = Math.max(0, hours - 40);
    const overtimeRate = rate * 1.5;
return round2(overtimeHours * overtimeRate);    
}

function calculateTaxes(grossPay) {
  return round2 (grossPay * 0.15);  
}

function processPayroll(employee) {
    const { name, hourlyRate, hoursWorked} = employee;

const basePay = calculateBasePay(hourlyRate, hoursWorked);
const overtimePay = calculateOvertimePay(hourlyRate, hoursWorked);
const grossPay = round2(basePay + overtimePay);
const taxes = calculateTaxes (grossPay);
const netPay = round2(grossPay - taxes);

return{ name, basePay, overtimePay, grossPay, taxes, netPay };
}

console.log ("===Payroll Report ===");
for (const emp of employees) {
    const p = processPayroll(emp);
    console.log(
        `${p.name} | Base: $${p.basePay.toFixed(2)} | OT: $${p.overtimePay.toFixed(2)}|`+
        `Gross: $${p.grossPay.toFixed(2)}| Taxes: $${p.taxes.toFixed(2)} | Net: $${p.netPay.toFixed(2)}`
    );
}

const totals = employees 
.map(processPayroll)
.reduce((acc,p)=> {
acc.base += p.basePay;
acc.ot += p.overtimePay;
acc.gross += p.grossPay;
acc.taxes += p.taxesPay;
acc.net += p.netPay;
}, {base:0, ot:0, gross:0, taxes:0, net:0});

console.log ("===Run Totals ===");
console.log(
`Base: $${round2(totals.base).toFixed(2)} | OT: $${round2(totals.ot)}.toFixed(2)} | `+
`Gross: $${round2 (totals.gross).toFixed(2)} | Taxes: $${round2(totals.taxes).toFixed(2)} | ` +
`Net: $${round2(totals.net).toFixed(2)} `
);