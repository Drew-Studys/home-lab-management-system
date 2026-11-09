async function updateCPU() {

    // 1. Fetch data from your FastAPI backend

	const backendResponse = await fetch("http://100.107.17.97:8000/api/system");

// 2. Convert the response from JSON
// 3. Extract the CPU percentage
	const backendData = await backendResponse.json();
	const cpuPercentage = backendData.CPU;
		

	console.log(cpuPercentage);
// 4. Update the HTML element
	const cpuElement = document.getElementById("cpu");
	cpuElement.textContent = cpuPercentage + "%";
	}
updateCPU();

//The RAM FETCHING AND DISPLAYIN FUNCTION
async function updateRAM() {

	const backendResponseRAM = await fetch("http://100.107.17.97:8000/api/system");
	const backendDataRAM = await backendResponseRAM.json();

	const RAMusage = backendDataRAM.RAM;
	console.log(RAMusage);

	const ramElement = document.getElementById("ram");
//Updating the RAM Element in HTML
	ramElement.textContent = RAMusage + "%";
	}
updateRAM();

//CREATING THE TEMP Function and Converting it from C to F
async function updateTEMP() {

	const backendRespTEMP = await fetch("http://100.107.17.97:8000/api/system");
	const backendDataTEMP = await backendRespTEMP.json()

	const tempC = backendDataTEMP.TEMPERATURE;
	console.log(tempC);

	const tempElement = document.getElementById("temp");
//There was a rounding issue when converting from celsius to f on the frontend so the .tofixed rounds it to one dec
	tempElement.textContent = ((tempC * 9/5) + 32).toFixed(1) + "\u00B0F";
	}
updateTEMP();

//Attemping to set the interval of function refresh to 10 seconds or 10k miliseconds

setInterval(updateCPU, 10000);
setInterval(updateRAM, 10000);
setInterval(updateTEMP, 10000);

//November 5th Implementing the Time-Card Updates on the top of the dashboard!!
async function updateTIME(){
//Upadting the Days Counter
	const reqTIME = await fetch("http://100.107.17.97:8000/api/system");
	const jsonTIME = await reqTIME.json()
	const daysJ = jsonTIME.UPTIME.DAYS;
	console.log(daysJ);

	const dayElement = document.getElementById("days");
	dayElement.textContent = daysJ

//Writing the hours portion of the function
	const hoursJ = jsonTIME.UPTIME.HOURS;
	console.log(hoursJ);

	const hourElement = document.getElementById("hours");
	hourElement.textContent = hoursJ 

//That portion was signifigantly easier than I thought, Using the first API request we can take the dictionary, and the already
//parsed JSON data and assigning it to a constant, instead of making multiple HTTP requests!!
//It's basically just more efficient on the hardware!

//Now to put the minutes into the HTML Element that it is assigned to!
	const minJ = jsonTIME.UPTIME.MINS;
	console.log(minJ);

	const minElement = document.getElementById("minutes");
	minElement.textContent = minJ

//Doing the seconds element, and then applying a set interval command to this function, "Updates every second"
	const secJ = jsonTIME.UPTIME.SECS;
	console.log(secJ);

	const secElement = document.getElementById("seconds");
	secElement.textContent = secJ
	}
updateTIME();

setInterval(updateTIME, 1000);

//This .js file is starting to get crammed 0_0 Anyways, implementation of network monitoring and transfer rate
//Algorithms on 11/7/26 

async function network_monitoring(){
//This portion pulls the actual upload value
	const httpNetworkB = await fetch("http://100.107.17.97:8000/api/network");
	const backendNetwork = await httpNetworkB.json();
//Now we have the dictionary pulled from the backend, but we don't know what unit is displaying unless
//We pull it from the dictionary and apply it...
	const uploadUnit = backendNetwork.UPLOAD_UNIT
	const uploadSpeed = backendNetwork.UPLOAD
	console.log(uploadSpeed);

	const uploadElement = document.getElementById("uploads");

	uploadElement.textContent = uploadSpeed + " " + uploadUnit;
//There is something stupidly satisfying with stacking building blocks you understand to design your own system
//Anyways I'm continuing work on adding download speeds too!! Using the same API request and then hooking it 
//Up to the interval method as well!

	const downloadUnit = backendNetwork.DOWNLOAD_UNIT
	const downloadSpeed = backendNetwork.DOWNLOAD
	console.log(downloadSpeed);

	const downloadElement = document.getElementById("downloads");
	downloadElement.textContent = downloadSpeed + " " + downloadUnit;

	}
network_monitoring();
setInterval(network_monitoring, 3000);
