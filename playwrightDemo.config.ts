import {defineConfig,devices} from "@playwright/test"

export default defineConfig({

    testDir:'./tests',
    fullyParallel:false,
    workers:1,
    


    use:{
        browserName:'chromium',
        headless:false,
        trace:"retain-on-failure",     
        
    },
    projects:[{
       name:'apple',
       use : {browserName:'chromium',...devices['iPhone 12 Mini']} 
    }]

  
})