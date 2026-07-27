/* BLOCK_COMMENT */
// LINE_COMMENT
import type { ReadonlyRecord } from 'package'

export type ImportedRecord = ReadonlyRecord<string, UserKind>

@Decorator({
  number: 1,
  boolean: true,
  string: 'string',
  array: [1, 2, 3],
  object: { key: 'value' },
})
export class UserService<TValue> implements UserShape<TValue> {
  static readonly READONLY_CONSTANT = 42
  propertyName: TValue

  constructor(public readonly constructorParameter: TValue) {
    this.propertyName = constructorParameter
  }

  methodName(parameter: TValue): string {
    const mutableVariable = parameter
    // OPERATOR_TOKEN
    const nextValue = `${String(mutableVariable)}: INTERPOLATION_TOKEN`
    return nextValue
  }
}

export interface UserShape<TValue> {
  propertyName: TValue
  methodName(parameter: TValue): string
}

export type UserAlias = UserService<string>

export enum UserKind {
  Member = 'member',
}

export function declaredFunction(argument: UserKind): UserKind {
  return argument
}

export const CONSTANT_VARIABLE = UserKind.Member

export let mutableVariable = UserKind.Member

// Better Comments Test

export class TestClass {
  /**
   * Test Method
   * * Important information is highlighted
   * ! Deprecated method, do not use
   * ? Should this method be exposed through API?
   * TODO: refactor this method to conform to API
   * @param param The parameter for this method
   */
  public TestMethod(param: any): void {
    let testVar: number = 123

    // * This is a highlight
    if (testVar > 0) {
      throw new TypeError() // ! this is an alert
    }

    // ? This is a query
    let x = 1

    console.log({ param, x })

    //// this.lineOfCode() == commentedOut;

    // TODO: write some test cases
  }

  //!no spaces
  // !    Space then Tab
  //  !   Tab then Tab
  //  ! Tab then space

  // ? 汉字
  // * 123

  /*
     Test Method
     * Important information is highlighted
     ! Deprecated method, do not use
     ? Should this method be exposed through API?
     TODO: refactor this method to conform to API
     @param param The parameter for this method
  */
}

// INVALID_TOKEN @
