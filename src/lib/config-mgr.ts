import {
  readTextFile,
  BaseDirectory,
  exists,
  writeTextFile,
  mkdir,
} from "@tauri-apps/plugin-fs";

export type TConfig = {
  name: string;
  api_keys: { [platform: string]: string };
  tonality: { [aspect: string]: string };
  initialized: boolean;
};

let config: TConfig | null = null;

export const loadConfig = async () => {
  // Create config folder if necessary
  if (
    !(await exists("", {
      baseDir: BaseDirectory.AppConfig,
    }))
  ) {
    await mkdir("", {
      baseDir: BaseDirectory.AppConfig,
    });
    return;
  }

  // Read config if possible
  const configExists = await exists("config.json", {
    baseDir: BaseDirectory.AppConfig,
  });

  if (configExists) {
    const configText = await readTextFile("config.json", {
      baseDir: BaseDirectory.AppConfig,
    });
    const parsedConfig: TConfig = JSON.parse(configText);
    config = parsedConfig;
  }
};

export const updateConfig = async (newConfig: Partial<TConfig>) => {
  if (!config) {
    config = newConfig as TConfig;
  } else {
    config = { ...config, ...newConfig };
  }
  const contents = JSON.stringify(config);
  await writeTextFile("config.json", contents, {
    baseDir: BaseDirectory.AppConfig,
  });
};

export const getConfig = () => {
  return config;
};
