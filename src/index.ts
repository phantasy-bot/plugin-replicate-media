import { BasePlugin, type PluginTool } from "@phantasy/agent/plugins";

export class ReplicateMediaPlugin extends BasePlugin {
  name = "replicate-media";
  version = "2.0.0";
  description = "Replicate media-generation integration plugin for Phantasy.";

  protected displayName = "Replicate Media";
  protected category = "media";
  protected tags = ["replicate","media","generation","images"];
  protected permissions = ["internet"];
  protected workspace = "site" as const;
  protected extensionKind = "capability" as const;
  protected adminSurface =   {
    "tabId": "replicate-media",
    "label": "Replicate Media",
    "section": "site",
    "workspace": "site",
    "kind": "generic",
    "keywords": [
      "replicate",
      "media",
      "generation",
      "images"
    ]
  } as const;
  protected configSchema =   {
    "type": "object",
    "properties": {
      "enabled": {
        "type": "boolean",
        "default": true
      }
    }
  };

  getTools(): PluginTool[] {
    return [];
  }
}

export default ReplicateMediaPlugin;
