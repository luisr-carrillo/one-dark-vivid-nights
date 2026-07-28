export interface TextMateRule {
  readonly name: string;
  readonly scope: string | readonly string[];
  readonly settings: {
    readonly foreground?: string;
    readonly fontStyle?: string;
  };
}
