const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const startStr = `              <motion.div \n                initial={{ opacity: 0, y: 20 }}\n                animate={{ opacity: 1, y: 0 }}\n                transition={{ delay: 1.7 }}`;
const endStr = `                    ))}
                  </div>
                </div>
              </motion.div>`;

const replacement = `              <DropdownCertification 
                title="PPM Program Pelatihan Sertifikasi"
                subtitle="Supply Chain & Logistics"
                iconBgColor="bg-orange-100"
                iconTextColor="text-orange-500"
                dotColor="bg-orange-400"
                delay={1.7}
                items={[
                  "Certified Supply Chain Manager (CSCM)",
                  "Certified Warehouse Manager (CWM)",
                  "Certified Logistic Manager (CLM)",
                  "Certified Logistic Supervisor (CLS)"
                ]}
              />

              <DropdownCertification 
                title="LPMA-STMA Trisakti"
                subtitle="Qualified Risk Management"
                iconBgColor="bg-pink-100"
                iconTextColor="text-pink-500"
                dotColor="bg-pink-400"
                delay={1.8}
                items={[
                  "QRMO (Qualified Risk Management Officer)",
                  "QRMA (Qualified Risk Management Analyst)",
                  "QRMP (Qualified Risk Management Professional)",
                  "QCRO (Qualified Chief Risk Officer)",
                  "RGP (Qualified Risk Governance Professional)"
                ]}
              />

              <DropdownCertification 
                title="LSPMR (Lembaga Sertifikasi Profesi Manajemen Risiko)"
                subtitle="Sertifikasi BNSP / GIRMA"
                iconBgColor="bg-violet-100"
                iconTextColor="text-violet-500"
                dotColor="bg-violet-400"
                delay={1.9}
                items={[
                  "ANAMROP (BNSP) atau CROP (GIRMA)",
                  "AMROP (BNSP) atau CRPP (GIRMA)",
                  "ANAMROT (BNSP) atau CRMO (GIRMA)",
                  "AMROT (BNSP) atau CRMP (GIRMA)",
                  "ATKRT (BNSP) ATAU CRGP (GIRMA)",
                  "AMKU (BNSP) ATAU BCMCP (GIRMA)",
                  "Ahli Manajemen Risiko Asuransi Terintegrasi (AMRAT)"
                ]}
              />

              <DropdownCertification 
                title="SCI (Supply Chain Indonesia)"
                subtitle="Pelatihan Sertifikasi & Eksekutif"
                iconBgColor="bg-blue-100"
                iconTextColor="text-blue-500"
                dotColor="bg-blue-400"
                delay={2.0}
                items={[
                  "Basic Logistics",
                  "Supply Chain Management",
                  "Warehouse Management",
                  "Transportation Management",
                  "Cold Chain Logistics",
                  "Inventory Management",
                  "Procurement Management",
                  "Demand Forecast & Sales Operations Planning",
                  "Dangerous Goods for Multimode Transport",
                  "Ekspor Impor"
                ]}
              />

              <DropdownCertification 
                title="Skema Sertifikasi KAN"
                subtitle="Komite Akreditasi Nasional"
                iconBgColor="bg-teal-100"
                iconTextColor="text-teal-500"
                dotColor="bg-teal-400"
                delay={2.1}
                columns="md:grid-cols-2 lg:grid-cols-3"
                items={[
                  "Ahli Life Cycle Industry",
                  "Ahli Muda K3",
                  "Ahli Sistem Manufaktur",
                  "Analis Life Cycle Industry",
                  "Analis Manajemen Mutu",
                  "Analis Ops. Excellence",
                  "Analis PPIC",
                  "Analis Rantai Pasok",
                  "Analis Service Excellence",
                  "Analis Sistem Manufaktur",
                  "Analis Transportasi Logistik",
                  "Associate Project Manager",
                  "Ergonomy Analyst",
                  "Ergonomy Operator",
                  "Ergonomy Specialist",
                  "ERM Analyst",
                  "ERM Manager",
                  "Human Capital Manager",
                  "Human Capital Supervisor",
                  "Manajer K3",
                  "Manajer Proyek",
                  "Manajer Mutu",
                  "Manajer Aset",
                  "Manajer Energi",
                  "Manajer ERP",
                  "Manajer Industrial Engineering",
                  "Manajer Operational Excellence",
                  "Manajer PPIC",
                  "Manajer Produksi",
                  "Manajer Rantai Pasok",
                  "Manajer Service Excellence",
                  "Manajer Transportasi Logistik",
                  "Operator K3",
                  "Supervisor Industrial Engineering",
                  "Supervisor Produksi",
                  "Supervisor Sistem Manufaktur",
                  "Teknisi ERP",
                  "Teknisi Life Cycle Industry",
                  "Green Belt Lean Six Sigma",
                  "Yellow Belt Lean Six Sigma"
                ]}
              />`;

const startIndex = code.indexOf(startStr);
const endIndex = code.indexOf(endStr) + endStr.length;

if (startIndex !== -1 && code.indexOf(endStr) !== -1) {
  code = code.substring(0, startIndex) + replacement + code.substring(endIndex);
  fs.writeFileSync('src/App.tsx', code);
  console.log("Replaced successfully");
} else {
  console.log("Could not find start or end string");
  console.log("Start index:", startIndex);
  console.log("End index:", code.indexOf(endStr));
}
