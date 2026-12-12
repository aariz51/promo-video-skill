import { Config } from "@remotion/cli/config";
import { existsSync } from "node:fs";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setConcurrency(1);
Config.setChromiumOpenGlRenderer("angle");

const macChrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
if (existsSync(macChrome)) {
  Config.setBrowserExecutable(macChrome);
}
