import { BasePlugin, PluginManifest, PluginTool } from "@phantasy/core";

export class UreplicateUmediaPlugin extends BasePlugin {
  readonly name = "replicate-media";
  readonly version = "1.0.0";

  getManifest(): PluginManifest {
    return {
      name: this.name,
      version: this.version,
      description: "replicate-media plugin for Phantasy",
      author: "Phantasy",
      license: "BUSL-1.1",
      repository: "https://github.com/phantasy-bot/plugin-replicate-media",
    };
  }

  getTools(): PluginTool[] {
    return [];
  }

  async initialize(): Promise<void> {
    console.log("[UreplicateUmediaPlugin] Initialized");
  }
}

export default UreplicateUmediaPlugin;
