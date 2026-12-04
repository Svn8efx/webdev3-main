
// 1. Local module
const math = require("./math.js");

// 2. Core module
const os = require("os");

// 3. Third-party module
const express = require("express");

// Using local module
console.log(math.add(5, 10));
console.log(math.subtract(10, 5));

// Using core module
console.log(os.cpus().length);

// Hello message
console.log("Hello Students!!");