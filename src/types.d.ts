declare module "battery-level" {
  export default function batteryLevel(): Promise<number>;
}

declare module "is-charging" {
  export default function isCharging(): Promise<boolean>;
}
