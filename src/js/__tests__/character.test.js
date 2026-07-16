import Character from '../character';
import Bowman from '../bowman';
import Swordsman from '../swordsman';
import Magician from '../magician';
import Daemon from '../daemon';
import Undead from '../undead';
import Zombie from '../zombie';

describe('Character base class validation', () => {
  test('should throw error if name is too short', () => {
    expect(() => new Character('A', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('should throw error if name is too long', () => {
    expect(() => new Character('VeryLongNameHere', 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('should throw error if name is not a string', () => {
    expect(() => new Character(123, 'Bowman')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('should throw error if type is invalid', () => {
    expect(() => new Character('Hero', 'Warrior')).toThrow('Некорректный тип персонажа');
  });

  test('should successfully create base character with valid arguments', () => {
    const char = new Character('Hero', 'Bowman');
    expect(char.name).toBe('Hero');
    expect(char.type).toBe('Bowman');
    expect(char.health).toBe(100);
    expect(char.level).toBe(1);
  });
});

describe('Subclasses instantiation and stats', () => {
  test('should correctly create Bowman', () => {
    const char = new Bowman('Legolas');
    expect(char).toEqual({
      name: 'Legolas',
      type: 'Bowman',
      health: 100,
      level: 1,
      attack: 25,
      defence: 25,
    });
  });

  test('should correctly create Swordsman', () => {
    const char = new Swordsman('Aragorn');
    expect(char.attack).toBe(40);
    expect(char.defence).toBe(10);
  });

  test('should correctly create Magician', () => {
    const char = new Magician('Gandalf');
    expect(char.attack).toBe(10);
    expect(char.defence).toBe(40);
  });

  test('should correctly create Daemon', () => {
    const char = new Daemon('Azazel');
    expect(char.attack).toBe(10);
    expect(char.defence).toBe(40);
  });

  test('should correctly create Undead', () => {
    const char = new Undead('Sylvanas');
    expect(char.attack).toBe(25);
    expect(char.defence).toBe(25);
  });

  test('should correctly create Zombie', () => {
    const char = new Zombie('Shaun');
    expect(char.attack).toBe(40);
    expect(char.defence).toBe(10);
  });
});