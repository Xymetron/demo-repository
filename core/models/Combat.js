/**
 * Xymetron Core - Combat System
 * Handles attacks, battles, and damage resolution
 */

class Combat {
  constructor() {
    this.activeBattles = new Map();
    this.combatLog = [];
  }

  // Attack between two users
  static attack(attacker, defender, options = {}) {
    const attack = {
      id: `atk_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      attackerId: attacker.id,
      defenderId: defender.id,
      timestamp: Date.now(),
      type: options.type || 'physical', // physical, ranged, magic, special
      weapon: options.weapon || 'fists',
      location: options.location || 'unknown',
      isStealth: options.isStealth || false,
      isSuccess: false,
      damage: 0,
      criticalHit: false,
      log: []
    };

    // Calculate hit chance
    let hitChance = 0.7; // Base 70%
    
    if (attacker.heroData.powerLevel > 0) {
      hitChance += attacker.heroData.powerLevel * 0.05;
    }
    
    if (defender.heroData.powerLevel > 0) {
      hitChance -= defender.heroData.powerLevel * 0.03;
    }
    
    if (attack.isStealth) {
      hitChance += 0.2; // +20% for stealth
    }

    const roll = Math.random();
    attack.isSuccess = roll < hitChance;
    attack.log.push(`Hit chance: ${(hitChance * 100).toFixed(1)}%, Roll: ${(roll * 100).toFixed(1)}%`);

    if (attack.isSuccess) {
      // Calculate damage
      let baseDamage = this.calculateBaseDamage(attacker, attack.type, attack.weapon);
      
      // Critical hit chance
      const critChance = 0.15; // 15% base
      attack.criticalHit = Math.random() < critChance;
      
      if (attack.criticalHit) {
        baseDamage *= 2;
        attack.log.push('CRITICAL HIT! Damage doubled!');
      }

      // Apply defense reduction
      const defense = this.calculateDefense(defender);
      attack.damage = Math.max(1, Math.floor(baseDamage - (defense * 0.5)));

      // Apply damage to defender
      const result = defender.takeDamage(attack.damage, attack.type);
      
      attack.log.push(`Dealt ${attack.damage} damage (Defense: ${defense})`);
      attack.log.push(`Defender HP: ${defender.health.hp}/${defender.health.maxHp}`);
      
      if (result.critical) {
        attack.log.push('DEFENDER IS CRITICAL!');
      }
    } else {
      attack.log.push('Attack MISSED!');
    }

    return attack;
  }

  static calculateBaseDamage(attacker, type, weapon) {
    let base = 10;

    // Hero power bonus
    if (attacker.heroData.isHero || attacker.heroData.isVillain) {
      base += attacker.heroData.powerLevel * 5;
    }

    // Military training bonus
    if (attacker.militaryData.isSoldier) {
      base += 5;
    }

    // Weapon modifiers
    const weapons = {
      'fists': 1,
      'knife': 1.5,
      'sword': 2,
      'gun': 2.5,
      'rifle': 3,
      'magic_staff': 2,
      'energy_blaster': 3.5
    };

    base *= (weapons[weapon] || 1);

    // Type bonuses
    if (type === 'magic' && attacker.heroData.path === 'magic') {
      base *= 1.5;
    }
    if (type === 'technology' && attacker.heroData.path === 'technology') {
      base *= 1.5;
    }

    return Math.floor(base);
  }

  static calculateDefense(defender) {
    let defense = 5;

    // Hero power bonus
    if (defender.heroData.isHero || defender.heroData.isVillain) {
      defense += defender.heroData.powerLevel * 2;
    }

    // Military training bonus
    if (defender.militaryData.isSoldier) {
      defense += 3;
    }

    // Armor bonus (if any)
    if (defender.equipment && defender.equipment.armor) {
      defense += defender.equipment.armor.defense || 0;
    }

    return defense;
  }

  // Battle between countries
  static countryBattle(countryA, countryB, options = {}) {
    const battle = {
      id: `battle_${Date.now()}`,
      aggressor: countryA.id,
      defender: countryB.id,
      timestamp: Date.now(),
      location: options.location || 'border',
      type: options.type || 'land', // land, naval, air
      duration: 0,
      casualties: {
        countryA: { soldiers: 0, civilians: 0 },
        countryB: { soldiers: 0, civilians: 0 }
      },
      result: null,
      log: []
    };

    // Calculate military strength
    const strengthA = this.calculateMilitaryStrength(countryA);
    const strengthB = this.calculateMilitaryStrength(countryB);

    battle.log.push(`${countryA.name} Military Strength: ${strengthA}`);
    battle.log.push(`${countryB.name} Military Strength: ${strengthB}`);

    // Add randomness
    const varianceA = 0.8 + (Math.random() * 0.4); // 0.8 to 1.2
    const varianceB = 0.8 + (Math.random() * 0.4);

    const effectiveA = strengthA * varianceA;
    const effectiveB = strengthB * varianceB;

    // Determine winner
    const ratio = effectiveA / effectiveB;
    
    if (ratio > 1.5) {
      battle.result = 'countryA_victory';
      battle.log.push(`${countryA.name} achieves decisive victory!`);
    } else if (ratio > 1.0) {
      battle.result = 'countryA_tactical_victory';
      battle.log.push(`${countryA.name} achieves tactical victory!`);
    } else if (ratio > 0.67) {
      battle.result = 'stalemate';
      battle.log.push('Battle ends in stalemate!');
    } else if (ratio > 0.4) {
      battle.result = 'countryB_tactical_victory';
      battle.log.push(`${countryB.name} achieves tactical victory!`);
    } else {
      battle.result = 'countryB_victory';
      battle.log.push(`${countryB.name} achieves decisive victory!`);
    }

    // Calculate casualties
    const totalCasualties = Math.floor(Math.min(strengthA, strengthB) * 0.1 * (1 + Math.random()));
    const casualtyRatio = ratio > 1 ? ratio : 1/ratio;

    battle.casualties.countryA.soldiers = Math.floor(totalCasualties / casualtyRatio);
    battle.casualties.countryB.soldiers = Math.floor(totalCasualties * casualtyRatio);
    
    // Civilian casualties (higher in prolonged battles)
    if (options.targetsCivilians) {
      battle.casualties.countryA.civilians = Math.floor(battle.casualties.countryA.soldiers * 0.2);
      battle.casualties.countryB.civilians = Math.floor(battle.casualties.countryB.soldiers * 0.2);
    }

    battle.log.push(`Casualties - ${countryA.name}: ${battle.casualties.countryA.soldiers} soldiers`);
    battle.log.push(`Casualties - ${countryB.name}: ${battle.casualties.countryB.soldiers} soldiers`);

    return battle;
  }

  static calculateMilitaryStrength(country) {
    let strength = 0;

    // Active military
    strength += country.military.active * 10;
    
    // Reserve (less effective)
    strength += country.military.reserve * 5;

    // Units bonus
    country.military.units.forEach(unit => {
      strength += unit.strength || 100;
    });

    // Weapons bonus
    country.military.weapons.forEach(weapon => {
      strength += weapon.power || 50;
    });

    // Budget multiplier
    if (country.military.budget > 0) {
      strength *= (1 + country.military.budget / 1000000);
    }

    // Alliance bonus
    if (country.military.allies && country.military.allies.length > 0) {
      strength *= 1.1; // 10% bonus per alliance (capped)
    }

    return Math.floor(strength);
  }

  // Assassination attempt
  static assassination(assassin, target, options = {}) {
    const attempt = {
      id: `assassination_${Date.now()}`,
      assassinId: assassin.id,
      targetId: target.id,
      timestamp: Date.now(),
      method: options.method || 'stealth', // stealth, poison, sniper, bomb
      isSuccess: false,
      isCaught: false,
      log: []
    };

    // Calculate success chance
    let successChance = 0.3; // Base 30%

    if (assassin.heroData.isVillain) {
      successChance += assassin.heroData.powerLevel * 0.1;
    }

    if (target.heroData.isHero) {
      successChance -= target.heroData.powerLevel * 0.15;
    }

    if (target.militaryData.isSoldier) {
      successChance -= 0.2;
    }

    if (attempt.method === 'poison') {
      successChance += 0.15;
    }

    const roll = Math.random();
    attempt.isSuccess = roll < successChance;
    attempt.log.push(`Success chance: ${(successChance * 100).toFixed(1)}%, Roll: ${(roll * 100).toFixed(1)}%`);

    // Chance of being caught
    if (!attempt.isSuccess) {
      const catchChance = 0.6;
      attempt.isCaught = Math.random() < catchChance;
      
      if (attempt.isCaught) {
        attempt.log.push('Assassin was CAUGHT!');
      } else {
        attempt.log.push('Assassin escaped!');
      }
    } else {
      // Deal massive damage
      const damage = target.health.maxHp * 0.8; // 80% of max HP
      target.takeDamage(damage, 'assassination');
      attempt.log.push(`Target took ${damage} damage!`);
      
      if (target.status === 'dead') {
        attempt.log.push('ASSASSINATION SUCCESSFUL! Target killed!');
      } else {
        attempt.log.push('Target critically injured but survived!');
      }
    }

    return attempt;
  }

  // Terrorist attack
  static terroristAttack(terroristGroup, target, options = {}) {
    const attack = {
      id: `terror_${Date.now()}`,
      groupId: terroristGroup.id,
      target: target, // Can be user, building, or area
      targetType: options.targetType || 'civilian', // civilian, government, military
      method: options.method || 'bomb', // bomb, shooting, kidnapping
      timestamp: Date.now(),
      casualties: 0,
      damage: 0,
      isSuccess: false,
      perpetratorsCaught: false,
      log: []
    };

    // Success based on security level
    let successChance = 0.5;
    
    if (target.countryId) {
      const country = global.gameState?.countries?.find(c => c.id === target.countryId);
      if (country && country.justice.policeForce > 1000) {
        successChance -= 0.3;
      }
    }

    attack.isSuccess = Math.random() < successChance;

    if (attack.isSuccess) {
      // Calculate casualties
      attack.casualties = Math.floor(Math.random() * 20) + 1;
      attack.damage = Math.floor(Math.random() * 10000) + 1000;
      
      attack.log.push(`Attack successful! ${attack.casualties} casualties, $${attack.damage} damage`);
    } else {
      attack.log.push('Attack foiled by security forces!');
      attack.perpetratorsCaught = Math.random() < 0.7;
      
      if (attack.perpetratorsCaught) {
        attack.log.push('Perpetrators apprehended!');
      }
    }

    return attack;
  }

  // Log combat event
  logCombat(event) {
    this.combatLog.push({
      ...event,
      loggedAt: Date.now()
    });

    // Keep only last 1000 events
    if (this.combatLog.length > 1000) {
      this.combatLog.shift();
    }
  }

  getCombatHistory(userId, limit = 50) {
    return this.combatLog
      .filter(event => 
        event.attackerId === userId || 
        event.defenderId === userId ||
        event.assassinId === userId ||
        event.targetId === userId
      )
      .slice(-limit);
  }
}

module.exports = Combat;
