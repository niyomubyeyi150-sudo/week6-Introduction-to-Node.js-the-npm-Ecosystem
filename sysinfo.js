
import os from "node:os";
import process from "node:process";

// Get system information
const platform = os.platform();
const cpuCount = os.cpus().length;
const freeMemory = os.freemem();
const homeDirectory = os.homedir();
const nodeVersion = process.version;

// Convert free memory from bytes to megabytes
const freeMemoryMB = (freeMemory / (1024 * 1024)).toFixed(2);

// Display the information
console.log("========== SYSTEM INFORMATION ==========");
console.log(`Platform: ${platform}`);
console.log(`CPU Cores: ${cpuCount}`);
console.log(`Free Memory: ${freeMemoryMB} MB`);
console.log(`Home Directory: ${homeDirectory}`);
console.log(`Node.js Version: ${nodeVersion}`);
console.log("========================================");
