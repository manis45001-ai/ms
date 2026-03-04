import { ms, parse, parseStrict, format } from "./index";

describe("src/index.ts", () => { 
  describe("ms", () => {
    it("should parse a string with milliseconds", () => {
      expect(ms("10ms")).toBe(10);
    });

    it("should parse a string with seconds", () => {
      expect(ms("1s")).toBe(1000);
    });

    it("should parse a string with minutes", () => {
      expect(ms("1m")).toBe(60000);
    });

    it("should parse a string with hours", () => {
      expect(ms("1h")).toBe(3600000);
    });

    it("should parse a string with days", () => {
      expect(ms("1d")).toBe(86400000);
    });

    it("should parse a string with weeks", () => {
      expect(ms("1w")).toBe(604800000);
    });

    it("should parse a string with years", () => {
      expect(ms("1y")).toBe(31557600000);
    });

    it("should parse a string with different units", () => {
      expect(ms("1.5h")).toBe(5400000);
      expect(ms("1.5 hrs")).toBe(5400000);
      expect(ms("1.5 hr")).toBe(5400000);
      expect(ms("1.5 h")).toBe(5400000);
    });

    it("should parse a string with spaces", () => {
      expect(ms("10 ms")).toBe(10);
      expect(ms("10 seconds")).toBe(10000);
    });

    it("should format a number to a string", () => {
      expect(ms(1000)).toBe("1s");
    });

    it("should format a number to a string with long option", () => {
      expect(ms(1000, { long: true })).toBe("1 second");
    });

    it("should throw an error if value is not a string or number", () => {
      expect(() => ms(null as any)).toThrow();
    });
  });

  describe("parse", () => {
    it("should parse a string with milliseconds", () => {
      expect(parse("10ms")).toBe(10);
    });

    it("should parse a string with seconds", () => {
      expect(parse("1s")).toBe(1000);
    });

    it("should parse a string with minutes", () => {
      expect(parse("1m")).toBe(60000);
    });

    it("should parse a string with hours", () => {
      expect(parse("1h")).toBe(3600000);
    });

    it("should parse a string with days", () => {
      expect(parse("1d")).toBe(86400000);
    });

    it("should parse a string with weeks", () => {
      expect(parse("1w")).toBe(604800000);
    });

    it("should parse a string with years", () => {
      expect(parse("1y")).toBe(31557600000);
    });

    it("should parse a string with different units", () => {
      expect(parse("1.5h")).toBe(5400000);
    });

    it("should parse a string with spaces", () => {
      expect(parse("10 ms")).toBe(10);
    });

    it("should return NaN if the string can't be parsed", () => {
      expect(isNaN(parse("abc"))).toBe(true);
    });

    it("should throw an error if the string is empty", () => {
      expect(() => parse("")).toThrow();
    });

    it("should throw an error if the string is too long", () => {
      expect(() => parse("a".repeat(101))).toThrow();
    });

    it("should handle negative values", () => {
      expect(parse("-1s")).toBe(-1000);
    });
  });

  describe("parseStrict", () => {
    it("should parse a string with milliseconds", () => {
      expect(parseStrict("10ms")).toBe(10);
    });

    it("should parse a string with seconds", () => {
      expect(parseStrict("1s")).toBe(1000);
    });

    it("should parse a string with minutes", () => {
      expect(parseStrict("1m")).toBe(60000);
    });

    it("should parse a string with hours", () => {
      expect(parseStrict("1h")).toBe(3600000);
    });

    it("should parse a string with days", () => {
      expect(parseStrict("1d")).toBe(86400000);
    });

    it("should parse a string with weeks", () => {
      expect(parseStrict("1w")).toBe(604800000);
    });

    it("should parse a string with years", () => {
      expect(parseStrict("1y")).toBe(31557600000);
    });

    it("should parse a string with different units", () => {
      expect(parseStrict("1.5h")).toBe(5400000);
    });

    it("should parse a string with spaces", () => {
      expect(parseStrict("10 ms")).toBe(10);
    });

    it("should handle negative values", () => {
      expect(parseStrict("-1s")).toBe(-1000);
    });
  });

  describe("format", () => {
    it("should format milliseconds to a short string", () => {
      expect(format(1000)).toBe("1s");
    });

    it("should format milliseconds to a long string", () => {
      expect(format(1000, { long: true })).toBe("1 second");
    });

    it("should format milliseconds to a long string with plural", () => {
      expect(format(60000 * 2, { long: true })).toBe("2 minutes");
    });

    it("should format milliseconds to a short string with plural", () => {
      expect(format(60000 * 2)).toBe("2m");
    });

    it("should throw an error if value is not a number", () => {
      expect(() => format("abc" as any)).toThrow();
    });
  });
});