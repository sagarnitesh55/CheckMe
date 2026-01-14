// ✅ Initialize after DOM is loaded
    document.addEventListener("DOMContentLoaded", () => {
    
        createCheckboxes();
        enforceGlobalLimit();

        document.getElementById('result').innerText = '';
        document.getElementById('result').style.display = "none";
      
        document.getElementById('warningSign').innerText = '';
        document.getElementById('warningSign').style.display = "none";

        document.getElementById('searchDoctors').innerText = '';
        document.getElementById('searchDoctors').style.display = "none";

        const checkboxes = document.querySelectorAll('input[type="checkbox"][name="options"]');

        checkboxes.forEach(cb => {
            cb.addEventListener('change', function () {
                if (this.checked) {
                    document.getElementById('result').style.display = "none";
                    document.getElementById('result').innerText = '';

                    document.getElementById('warningSign').innerText = '';
                    document.getElementById('warningSign').style.display = "none";

                    document.getElementById('searchDoctors').innerText = '';
                    document.getElementById('searchDoctors').style.display = "none";

                    let err = document.querySelector('.error2');

                    if (err) {
                        err.remove();
                    }
                    
                    let labels = document.getElementsByClassName('symptom-grid2');

                    while (labels.length > 0) {
                        labels[0].remove(); // removes the first one until none left
                    }

                    document.getElementById('btnAddSubmit').style.display = "none";
                    document.getElementById('btnSubmit').style.display = "";                                     

                }
            });
        });
    });
    
    let txtName ='';
    var illness = ['Cold', 'Flu', 'Diabetes', 'Hypertension', 'Asthma', 'Gastroenteritis', 'Depression'];
    var sympCold = ['Runny/stuffy nose', 'Sore throat', 'Coughing', 'Sneezing', 'Mild headache', 'Fatigue'];
    //var sympFlu = ['fever', 'chills', 'muscle aches', 'cough', 'sore throat', 'Fatigue', 'headache'];
    var sympDiabetes = ['Increased thirst/hunger', 'Frequent urination', 'Fatigue', 'Blurred vision', 'Slow-healing wounds'];
    var sympHypertension=['Often no symptoms', 'Sometimes headaches', 'Dizziness'];
    var sympAsthma = ['Wheezing', 'Shortness of breath', 'Chest tightness', 'Coughing'];
    var sympGastroenteritis = ['Diarrhea', 'Vomiting', 'Abdominal cramps', 'Fever', 'Dehydration'];
    var sympDepression = ['Persistent sadness', 'Loss of interest', 'Fatigue', 'Appetite/Sleep changes', 'Concentration issues'];
    var symFever = ['Weakness or Fatigue', 'Chills or shivering', 'Muscle aches', 'Coughing', 'Sore throat', 'Dehydration', 'Headache'];

    var SymCOVID_19 = ['Fever/Dry cough/Fatigue', 'Loss of taste/smell', 'Shortness of breath'];
    var SymTuberculosis = ['Persistent cough (>2 weeks)', 'Blood in sputum','Night sweats', 'weight loss']
    var symCOPD = ['Chronic cough', 'Shortness of breath, fatigue', 'Frequent chest infections'];
    var SymIBS = ['Abdominal pain, bloating', 'Diarrhea/constipation (alternating)']
    var symAcidReflux = ['Heartburn/Chest burning', 'Regurgitation', 'sour taste']
    var symMigraine = ['Severe headache (often one-sided)','Nausea, light sensitivity']
    var sympEpilepsy = ['Seizures', 'Loss of awareness', 'Convulsions']
    var symStroke = ['Sudden numbness/weakness (face, arm, leg)', 'Trouble speaking, vision changes', 'Severe headache']
    //var sympThyroid = ['Hyperthyroidism: weight loss, fast heartbeat, anxiety', 'Hypothyroidism: weight gain, fatigue, dry skin']
    var sympHyperthyroidism = ['Weight loss', 'Fast heartbeat', 'Anxiety']
    var sympHypothyroidism = ['Weight gain', 'Fatigue, Dry skin']
    var sympArthritis = ['Joint pain, stiffness', 'Swelling, reduced mobility']
    var sympOsteoporosis = ['Bone fragility, Fractures', 'Back pain']
    var sympEczema = ['Dry red patches', 'Itchy red patches']
    var sympPsoriasis = ['Thick skin patches', 'Scaly skin patches']
    var sympFungalInfections = ['Itching', 'Circular rash']
    var symAnxiety = ['Excessive worry', 'Restlessness', 'Palpitations, sweating']
    var symSchizophrenia = ['Hallucinations/Delusions', 'Disorganized thoughts']

  
    //Additional symptoms related to fever
    var symRespInfection = ['Cough or sore throat'];
    var symGastrointestinal_Issue = ['Nausea or vomiting'];
    var symDengue = ['Skin rash'];
    var symMalaria = ['Sweating followed by chills'];
    var symAppendicitisInfection = ['Abdominal pain'];


    // Mapping illness -> symptoms
    var illnessSymptoms  = {
        Cold: sympCold,
        //Flu: sympFlu,
        Diabetes: sympDiabetes,
        Hypertension: sympHypertension,
        Asthma: sympAsthma,
        Gastroenteritis: sympGastroenteritis,
        Depression: sympDepression,
        Fever: symFever,
        COVID_19: SymCOVID_19,
        Tuberculosis: SymTuberculosis,
        COPD: symCOPD,
        IBS: SymIBS,
        AcidReflux: symAcidReflux,
        Migraine: symMigraine,
        Epilepsy: sympEpilepsy,
        Stroke: symStroke,
        //Thyroid: sympThyroid,
        Hyperthyroidism: sympHyperthyroidism, 
        Hypothyroidism: sympHypothyroidism,
        Arthritis: sympArthritis,
        Osteoporosis: sympOsteoporosis,
        Eczema: sympEczema,
        Psoriasis: sympPsoriasis,
        FungalInfections: sympFungalInfections,
        Anxiety: symAnxiety,
        Schizophrenia: symSchizophrenia
    };

    var AddFeverSymptoms = {
        RespInfection: symRespInfection,
        Gastrointestinal_Issue: symGastrointestinal_Issue,
        Dengue: symDengue,
        Malaria: symMalaria,
        AppendicitisInfection: symAppendicitisInfection
    }


    // ✅ Create checkboxes dynamically
    function createCheckboxes() {
        const container = document.getElementById("checkbox-container");

        let uniqueSymptoms = new Set();
        for (let key in illnessSymptoms) {
            illnessSymptoms[key].forEach(symp => uniqueSymptoms.add(symp));
        }

        // Convert to array so we can loop with index
        let symptomList = Array.from(uniqueSymptoms).sort();

        let sympDiv = document.createElement("div");
        sympDiv.className = "symptom-grid"; // grid layout

        symptomList.forEach((symp, index) => {
            let lbl = document.createElement("label");
            lbl.innerHTML = `${index + 1}. <input type="checkbox" id="options" name="options" value="${symp}"> ${symp}`;
            sympDiv.appendChild(lbl);
        });

        container.appendChild(sympDiv);

    }

       // ✅ Create checkboxes dynamically
    function createAddCheckBoxes() {
        const container = document.getElementById("checkbox-container");

        let uniqueSymptoms = new Set();
        for (let key in AddFeverSymptoms) {
            AddFeverSymptoms[key].forEach(symp => uniqueSymptoms.add(symp));
        }

        // Convert to array so we can loop with index
        let symptomList = Array.from(uniqueSymptoms).sort();

        let sympDiv = document.createElement("div");
        sympDiv.className = "symptom-grid2"; // grid layout

        symptomList.forEach((AddFeveSymp, index) => {
            let lbl = document.createElement("label");
            lbl.className = "AddFeveSymp-lbl";
            lbl.innerHTML = `${index + 1}. <input type="checkbox" name="AddFeveSymp" id="AddFeveSymp" value="${AddFeveSymp}">I also have ${AddFeveSymp}`;
            sympDiv.appendChild(lbl);
        });

        container.appendChild(sympDiv);

    }

    function GetWarningSymptoms(AddWarningSymptoms, szName) {
        document.getElementById('warningSign').innerText = '';
        document.getElementById('warningSign').style.display = "block";
        const container = document.getElementById("warningSign");

        let sympDiv = document.createElement("div");
        sympDiv.className = "symptom-grid3"; // grid layout

        // Heading / intro message
        let heading = document.createElement("label");
        heading.innerHTML = `${szName}, You must see a doctor, if:<br>`;
        sympDiv.appendChild(heading);

        AddWarningSymptoms.forEach((AddWarnSymp, index) => {   
            let lbl = document.createElement("label");            
            lbl.innerHTML = `${index + 1}. ${AddWarnSymp}`;
            sympDiv.appendChild(lbl);
            //sympDiv.appendChild(document.createElement("br")); // line break for clarity
        });

        container.appendChild(sympDiv);

    }

    function capitalizeFirstLetter(str) {
        if (typeof str !== 'string' || str.length === 0) {
        return str; // Handle non-string input or empty strings
        }
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    // ✅ Called when Submit button is clicked
    function checkInput() {
        const container = document.getElementById("checkbox-container");
        document.getElementById("searchDoctors").innerHTML = '';
        const errorMsg = document.getElementById("error-msg");
        const allBoxes = document.querySelectorAll("input[type='checkbox'][name='options']");
        const checked = Array.from(allBoxes).filter(cb => cb.checked);

        let intAge=0;
        let intSufferDays=0;
        let txtSex='';

        txtName = document.getElementById("txtName").value;
        txtSex = document.getElementById("txtSex").value;
        intAge = document.getElementById("intAge").value;
        //intSufferDays = document.getElementById("intSufferDays").value;

        // ✅ Validate selection
        if(txtName == ''){
            alert('Name should not be blank!');
            return;
        }

        txtName = txtName.split(" ")[0];

        txtName = capitalizeFirstLetter(txtName);
        
        // if(txtSex == ''){
        //     alert('Sex should not be blank!');
        //     return;
        // }

        errorMsg.textContent = ""; // clear error

        if(intAge == ''){
            alert('Age should not be blank!');
            return;
        }

        if(intAge> 150 || intAge <= 0){
            alert('please enter a valid age!');
            //onblur('please enter a valid age!');
            //errorMsg.textContent = "please enter a valid age!"; 
            return;
        }

        if (checked.length == 0 || checked.length == 1) {
            //errorMsg.textContent = "⚠️ Please select at least 2 symptom.";
            alert("⚠️ Please select at least 2 symptom.");
            return;
        }
        if (checked.length > 3) {
            
            alert("⚠️ You can select a maximum of 3 symptoms.");
            return;
        }
        // ✅ Validate selection end

      

        // ✅ Collect selected symptoms
        const arrSelSymp = checked.map(cb => cb.value);

        let matched = false;
        let szRemedies =[];
        let szGetConsult =[];
        let szSuggestedRemedies ='';
        let szIllnessType ='';

        // ✅ Try to match illness
        for (let illness in illnessSymptoms) {
            const symps = illnessSymptoms[illness];

            if (arrSelSymp.every(symp => symps.includes(symp))) {
                matched = true;

                if(illness == 'Cold'){                  
                    szRemedies = ['Rest and hydration', 'Over-the-counter cold medicines (decongestants, pain relievers)',
'Warm fluids like tea or soup', 'Gargling salt water for a sore throat'];
                
                 szGetConsult = [
                    "Symptoms last more than 10 days or worsen",
                    "High fever (above 101.5°F or 38.6°C)",
                    "Severe sinus pain or swelling",
                    "Difficulty breathing or chest pain"
                ];

                }
                else if(illness == 'Diabetes'){
                    illness = 'Diabetes (Type 2)';

                    szRemedies =['Healthy diet (low sugar and refined carbs)', 'Regular exercise', 'Blood sugar monitoring', 'Medications or insulin therapy as prescribed', 'Regular medical check-ups']

                     szGetConsult = [
                        "Experiencing frequent urination, excessive thirst, or unexplained weight loss",
                        "Signs of high blood sugar (fruity breath, nausea, vomiting, confusion)",
                        "Poor wound healing or frequent infections",
                        "Regularly for management once diagnosed"
                    ];
                }
                else if(illness == 'Hypertension'){
                    illness = 'Hypertension (High Blood Pressure)';
                    szRemedies =['Balanced low-sodium diet','Regular physical activity', 'Stress management techniques (meditation, yoga)', 'Medication prescribed by a healthcare provider', 'Avoid smoking and limit alcohol']

                    szGetConsult = [
                        "Blood pressure readings are consistently high (above 140/90 mm Hg)",
                        "Symptoms like severe headaches, chest pain, vision changes, or shortness of breath occur",
                        "For regular monitoring if diagnosed"
                    ];
                }
                else if(illness == 'Asthma'){

                    szRemedies =["Avoid known triggers (allergens, smoke)","Use prescribed inhalers (bronchodilators, corticosteroids)","Monitor symptoms and have an asthma action plan","Regular check-ups with a doctor"]

                    szGetConsult = [
                        "Increased frequency or severity of asthma attacks",
                        "Difficulty speaking or walking due to shortness of breath",
                        "Blue lips or fingernails",
                        "Rescue inhaler is not relieving symptoms"
                    ];
                }
                else if(illness == 'Gastroenteritis'){

                    illness = 'Gastroenteritis (Stomach Flu)';
                    szRemedies=[ "Stay hydrated (oral rehydration solutions)","Eat bland, easy-to-digest foods once vomiting stops","Avoid dairy, caffeine, and fatty foods until recovery","Seek medical help if severe dehydration or prolonged symptoms occur"]

                    szGetConsult = [
                        "Signs of dehydration (dizziness, dry mouth, very little urine)",
                        "Bloody or black stools",
                        "High fever (above 101.5°F or 38.6°C)",
                        "Vomiting lasting more than 2 days",
                        "Severe abdominal pain"
                    ];
                }
                else if(illness == 'Depression'){

                    szRemedies=["Professional counseling or therapy",
                    "Medication prescribed by a psychiatrist (antidepressants)",
                    "Regular physical activity",
                    "Maintaining social connections",
                    "Healthy sleep and diet habits"]

                     szGetConsult = [
                        "Symptoms last more than two weeks or worsen",
                        "Thoughts of self-harm or suicide",
                        "Inability to carry out daily activities",
                        "Severe changes in sleep or appetite",
                        "You have concerns about your mental health"
                    ];

                }
                else if(illness == 'Fever'){

                    szRemedies=[  "Stay hydrated (drink water, clear fluids, or oral rehydration solutions)",
                    "Get plenty of rest",
                    "Use over-the-counter medications like acetaminophen or ibuprofen (as directed) to reduce fever and discomfort",
                    "Wear light clothing and use a light blanket if feeling chilled",
                    "Seek medical attention if fever is very high, persistent, or accompanied by severe symptoms"]

                     if(intAge <= 1 ){
                        szGetConsult = [
                           
                            "Fever in an infant under 3 months old (≥100.4°F / 38°C) – medical emergency",
                            "Infant is lethargic, difficult to wake, or has a high-pitched cry",
                            "Has trouble breathing",
                            "Has a seizure",
                            "Vomiting repeatedly or has persistent diarrhea",
                            "Skin looks mottled, pale, or blue",
                            "Bulging or sunken soft spot (fontanelle) on the head"

                        ];
                     }

                    if(intAge >= 1 && intAge < 13){
                        szGetConsult = [
                           
                            "Fever lasts more than 3 days",
                            "Temperature is 104°F (40°C) or higher",
                            "Child is unusually sleepy, confused, or unresponsive",
                            "Rash that doesn’t fade with pressure",
                            "Stiff neck or sensitivity to light",
                            "Persistent vomiting or signs of dehydration (dry mouth, no tears, few wet diapers/urination)",
                            "Seizure"
                        ];
                     }

                    if(intAge >= 13){
                         szGetConsult = [

                            "Fever is ≥103°F (39.4°C) or persists for more than 3 days",
                            "Severe headache or neck stiffness",
                            "Rash",
                            "Trouble breathing",
                            "Mental confusion or hallucinations",
                            "Chest pain or abdominal pain",
                            "Persistent vomiting or diarrhea",
                            "Seizure"
                        ];
                    }
                   
                }

                else if(illness == 'COVID_19'){
                    illness = 'COVID 19';
                }
                else if(illness == 'Tuberculosis'){
                    illness = 'Tuberculosis (TB)';
                }
                else if(illness == 'COPD'){
                   illness = 'Chronic Obstructive Pulmonary Disease (COPD)';
                }
                else if(illness == 'IBS'){
                    illness = 'Irritable Bowel Syndrome (IBS)';
                    //szIllnessType ='<b>About illness:</b> It is a Digestive System Disorders.'
                }
                else if(illness =='AcidReflux'){
                    illness = 'Acid Reflux (GERD)';
                }

                else if(illness == 'FungalInfections'){
                    illness = 'Fungal Infections'; 
                }
                else if(illness == 'Hyperthyroidism' || illness == 'Hypothyroidism'){
                    illness = 'Thyroid of type ' + illness;
                }

                 szRemedies.forEach((item, index) => {      
                    szSuggestedRemedies += (index + 1) + ". " + item + "." + "<br>";
                });
                
                if (illness === "Fever") {
                    if (confirm("Possible illness: Fever. Do you want to check for more symptoms causing Fever?")) {
                        
                        // Toggle submit buttons
                        document.getElementById("btnSubmit").style.display = "none";
                        document.getElementById("btnAddSubmit").style.display = "block";

                        // Prevent duplicate error paragraph
                        if (!document.getElementById("error-msg2")) {
                           
                            const sympDiv2 = document.createElement("p");
                            sympDiv2.id = "error-msg2";
                            sympDiv2.className = "error2";
                            sympDiv2.style.color = "rgb(139, 0, 0)";
                            sympDiv2.textContent = "⚠️ Select any 1, if you have symptom.";
                            container.appendChild(sympDiv2);
                        }

                        document.querySelector('.error2').style.display = "block";
 
                        createAddCheckBoxes(illness,szSuggestedRemedies);
                        return;
                    } else {
                        document.getElementById("result").innerHTML = `<b>Possible illness</b>: ${illness} <br><br><b>Suggested Remedies</b>:<br> ${szSuggestedRemedies}`;
                        document.getElementById("searchDoctors").innerHTML = `Find nearby doctors for ${illness}? <br> <button name="btnYes" id="btnYes" type="button">Yes</button>&nbsp;&nbsp;<button name="btnNo" id="btnNo" type="button">No</button>&nbsp;&nbsp;<button name="btnAboutDis" id="btnAboutDis" type="button">About Illness</button>`;
                    }
                } else {
                    document.getElementById("result").innerHTML = `<b>Possible illness</b>: ${illness} <br><br><b>Suggested Remedies</b>:<br> ${szSuggestedRemedies}`;
                    document.getElementById("searchDoctors").innerHTML = `Find nearby doctors for ${illness}? <br> <button name="btnYes" id="btnYes" type="button">Yes</button>&nbsp;&nbsp;<button name="btnNo" id="btnNo" type="button">No</button>&nbsp;&nbsp;<button name="btnAboutDis" id="btnAboutDis" type="button">About Illness</button>`;
                }
                
                const btnYes = document.getElementById('btnYes');
                const btnNo = document.getElementById('btnNo');
                const btnAboutDis = document.getElementById('btnAboutDis');

                function handleClickYes(illness) {
                    //console.log('Button yes was clicked!');            
                     window.location.href = `https://www.google.com/search?q=best+doctors+for+${illness}+near+me`; 
                }

                function handleClickNo(szGetCons, szName) {
                              
                    GetWarningSymptoms(szGetCons, szName);
                }

                function handleAboutDis(illness){
                    window.location.href = `https://www.google.com/search?q=what+is+${illness}`; 
                }

                btnYes.addEventListener('click', () => handleClickYes(illness));
                btnNo.addEventListener('click', () => handleClickNo(szGetConsult, txtName));
                btnAboutDis.addEventListener('click', () => handleAboutDis(illness));
                
                done();
                return; // ✅ stop once a match is found
            }
        }

        if (!matched) {
            document.getElementById("result").innerText = `❌ No matching illness found for: ${arrSelSymp.join(", ")}.`;
            done();
        }
    }

    function checkAddInput() {
        const allAddBoxes = document.querySelectorAll("input[type='checkbox'][name='AddFeveSymp']");
        const checkedAdd = Array.from(allAddBoxes).filter(cb1 => cb1.checked);
        const errorMsg2 = document.getElementById("error-msg2");

        // Validation
        if (checkedAdd.length > 1) {
            errorMsg2.textContent = "⚠️ You can select only 1 symptom of all.";
            return;
        }
        if (checkedAdd.length === 0) {
            errorMsg2.textContent = "⚠️ Select any 1, if you have symptom.";
            return;
        }

        errorMsg2.textContent = ""; // clear error

        // Collect selected symptoms
        let arrSelFevSymp = checkedAdd.map(cb1 => cb1.value);
        //alert("✅ You selected: " + arrSelFevSymp.join(", "));

        let matchedIllness = null;

        for (let illnessKey in AddFeverSymptoms) {
            let sympsfev = AddFeverSymptoms[illnessKey];

            if (arrSelFevSymp.every(symp2 => sympsfev.includes(symp2))) {
                // Map illness keys to display names
                switch (illnessKey) {
                    case 'Gastrointestinal_Issue':
                        matchedIllness = 'Gastrointestinal Issue';
                        break;
                    case 'RespInfection':
                        matchedIllness = 'Respiratory Infection';
                        break;
                    case 'AppendicitisInfection':
                        matchedIllness = 'Appendicitis or Infection';
                        break;
                    default:
                        matchedIllness = illnessKey;
                }

                document.getElementById('result').innerHTML = `<b>Possible illness</b>: ${matchedIllness}`;
                document.getElementById("searchDoctors").innerHTML =
                    `${txtName}, you should see a nearby doctor. <br>
                    <button name="btnYes" id="btnYes" type="button">
                        Locate nearby Doctors for ${matchedIllness}
                    </button>`;

                // Attach button click here
                const btnYes = document.getElementById('btnYes');
                btnYes.addEventListener('click', () => {
                    window.location.href =
                        `https://www.google.com/search?q=best+doctors+for+${matchedIllness}+near+me`;
                });
            }
        }

       done();
        return;
    }


    // ✅ Enforce exactly 2 total selections
    function enforceGlobalLimit() {
        const errorMsg = document.getElementById("error-msg");
        // let intAge = document.getElementById("intAge").value;
        // let ageInput = document.getElementById("intAge");

        // document.body.addEventListener("change", function (e) {    
        
        //   if(intAge> 150 || intAge <= 0){     
        //         errorMsg.textContent = "please enter a valid age!";                 
        //     } 
        // });

        document.body.addEventListener("change", function (e) {        
            if (e.target.type === "checkbox") {
                const allBoxes = document.querySelectorAll("input[type='checkbox'][name='options']");
                const checkedBoxes = Array.from(allBoxes).filter(cb => cb.checked);

                if (checkedBoxes.length > 3) {
                    e.target.checked = false; // prevent 4rth
                    errorMsg.textContent = "You can select maximum 3 options total!";
                } 
                else if (checkedBoxes.length < 2) {
                errorMsg.textContent = "Please select atleast 2 options.";
                }             
                else {
                    errorMsg.textContent = ""; // valid
                }
            }
        });
    }

    function done() {
        
        const res = document.getElementById('result');
        res.style.display = "block";
        document.getElementById('searchDoctors').style.display = "block";      
    }

   
       