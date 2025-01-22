const skills = [
	{ "Group": "Physical", "Name": "Basic Strike", "Potency": 0, "Element": "Physical", "Effect": "Deal Physical damage to 1 target.", "Note": "" },
	{ "Group": "Agi", "Name": "Agi", "MP": 3, "Potency": 15, "Element": "Fire", "Effect": "Deal Fire damage to 1 target.", "Note": "" },
	{ "Group": "Agi", "Name": "Agilao", "MP": 6, "Potency": 40, "Element": "Fire", "Effect": "Deal Fire damage to 1 target.", "Note": "" },
	{ "Group": "Agi", "Name": "Agidyne", "MP": 10, "Potency": 80, "Element": "Fire", "Effect": "Deal Fire damage to 1 target.", "Note": "" },
	{ "Group": "Agi", "Name": "Maragi", "MP": 8, "Potency": 10, "Element": "Fire", "Effect": "Deal Fire damage to all targets.", "Note": "" },
	{ "Group": "Agi", "Name": "Maragion", "MP": 15, "Potency": 30, "Element": "Fire", "Effect": "Deal Fire damage to all targets.", "Note": "" },
	{ "Group": "Agi", "Name": "Maragidyne", "MP": 25, "Potency": 75, "Element": "Fire", "Effect": "Deal Fire damage to all targets.", "Note": "" },
	{ "Group": "Bufu", "Name": "Bufu", "MP": 3, "Potency": 10, "Element": "Ice", "Effect": "Deal Ice damage to 1 target; 20% chance to inflict Freeze.", "Note": "" },
	{ "Group": "Bufu", "Name": "Bufula", "MP": 6, "Potency": 30, "Element": "Ice", "Effect": "Deal Ice damage to 1 target; 20% chance to inflict Freeze.", "Note": "" },
	{ "Group": "Bufu", "Name": "Bufudyne", "MP": 10, "Potency": 70, "Element": "Ice", "Effect": "Deal Ice damage to 1 target; 20% chance to inflict Freeze.", "Note": "" },
	{ "Group": "Bufu", "Name": "Mabufu", "MP": 8, "Potency": 5, "Element": "Ice", "Effect": "Deal Ice damage to all targets; 10% chance to inflict Freeze.", "Note": "" },
	{ "Group": "Bufu", "Name": "Mabufula", "MP": 15, "Potency": 20, "Element": "Ice", "Effect": "Deal Ice damage to all targets; 10% chance to inflict Freeze.", "Note": "" },
	{ "Group": "Bufu", "Name": "Mabufudyne", "MP": 25, "Potency": 65, "Element": "Ice", "Effect": "Deal Ice damage to all targets; 10% chance to inflict Freeze.", "Note": "" },
	{ "Group": "Zio", "Name": "Zio", "MP": 3, "Potency": 10, "Element": "Electric", "Effect": "Deal Electric damage to 1 target; 20% chance to inflict Shock.", "Note": "" },
	{ "Group": "Zio", "Name": "Zionga", "MP": 6, "Potency": 30, "Element": "Electric", "Effect": "Deal Electric damage to 1 target; 20% chance to inflict Shock.", "Note": "" },
	{ "Group": "Zio", "Name": "Ziodyne", "MP": 10, "Potency": 70, "Element": "Electric", "Effect": "Deal Electric damage to 1 target; 20% chance to inflict Shock.", "Note": "" },
	{ "Group": "Zio", "Name": "Mazio", "MP": 8, "Potency": 5, "Element": "Electric", "Effect": "Deal Electric damage to all targets; 10% chance to inflict Shock.", "Note": "" },
	{ "Group": "Zio", "Name": "Mazionga", "MP": 15, "Potency": 20, "Element": "Electric", "Effect": "Deal Electric damage to all targets; 10% chance to inflict Shock.", "Note": "" },
	{ "Group": "Zio", "Name": "Maziodyne", "MP": 25, "Potency": 65, "Element": "Electric", "Effect": "Deal Electric damage to all targets; 10% chance to inflict Shock.", "Note": "" },
	{ "Group": "Zan", "Name": "Zan", "MP": 3, "Potency": 10, "Element": "Force", "Effect": "Deal Force damage to 1 target; 50% chance to Instant Kill a Stoned target.", "Note": "" },
	{ "Group": "Zan", "Name": "Zanma", "MP": 6, "Potency": 30, "Element": "Force", "Effect": "Deal Force damage to 1 target; 50% chance to Instant Kill a Stoned target.", "Note": "" },
	{ "Group": "Zan", "Name": "Zandyne", "MP": 10, "Potency": 70, "Element": "Force", "Effect": "Deal Force damage to 1 target; 50% chance to Instant Kill a Stoned target.", "Note": "" },
	{ "Group": "Zan", "Name": "Mazan", "MP": 8, "Potency": 5, "Element": "Force", "Effect": "Deal Force damage to all targets; 30% chance to Instant Kill Stoned targets.", "Note": "" },
	{ "Group": "Zan", "Name": "Mazanma", "MP": 15, "Potency": 20, "Element": "Force", "Effect": "Deal Force damage to all targets; 30% chance to Instant Kill Stoned targets.", "Note": "" },
	{ "Group": "Zan", "Name": "Mazandyne", "MP": 25, "Potency": 65, "Element": "Force", "Effect": "Deal Force damage to all targets; 30% chance to Instant Kill Stoned targets.", "Note": "" },
	{ "Group": "Megido", "Name": "Megido", "MP": 30, "Potency": 30, "Element": "Almighty", "Effect": "Deal Almighty damage to all targets.", "Note": "" },
	{ "Group": "Megido", "Name": "Megidola", "MP": 40, "Potency": 60, "Element": "Almighty", "Effect": "Deal Almighty damage to all targets.", "Note": "" },
	{ "Group": "Megido", "Name": "Megidolaon", "MP": 50, "Potency": 90, "Element": "Almighty", "Effect": "Deal Almighty damage to all targets.", "Note": "" },
	{ "Group": "Hama", "Name": "Hama", "MP": 6, "Potency": "-", "Element": "Light", "Effect": "Attack 1 target with Light; 40% chance to Instant Kill.", "Note": "" },
	{ "Group": "Hama", "Name": "Hamaon", "MP": 10, "Potency": "-", "Element": "Light", "Effect": "Attack 1 target with Light; 60% chance to Instant Kill.", "Note": "" },
	{ "Group": "Hama", "Name": "Mahama", "MP": 15, "Potency": "-", "Element": "Light", "Effect": "Attack all targets with Light; 20% chance to Instant Kill.", "Note": "" },
	{ "Group": "Hama", "Name": "Mahamaon", "MP": 25, "Potency": "-", "Element": "Light", "Effect": "Attack all targets with Light; 30% chance to Instant Kill.", "Note": "" },
	{ "Group": "Mudo", "Name": "Mudo", "MP": 6, "Potency": "-", "Element": "Dark", "Effect": "Attack 1 target with Dark; 40% chance to Instant Kill.", "Note": "" },
	{ "Group": "Mudo", "Name": "Mudoon", "MP": 10, "Potency": "-", "Element": "Dark", "Effect": "Attack 1 target with Dark; 60% chance to Instant Kill.", "Note": "" },
	{ "Group": "Mudo", "Name": "Mamudo", "MP": 15, "Potency": "-", "Element": "Dark", "Effect": "Attack all targets with Dark; 20% chance to Instant Kill.", "Note": "" },
	{ "Group": "Mudo", "Name": "Mamudoon", "MP": 25, "Potency": "-", "Element": "Dark", "Effect": "Attack all targets with Dark; 30% chance to Instant Kill.", "Note": "" },
	{ "Group": "Mind", "Name": "Pulinpa", "MP": 5, "Potency": "-", "Element": "Mind", "Effect": "Attack 1 target with Mind; 60% chance to inflict Panic.", "Note": "" },
	{ "Group": "Mind", "Name": "Dormina", "MP": 9, "Potency": "-", "Element": "Mind", "Effect": "Attack all targets with Mind; 30% chance to inflict Sleep.", "Note": "" },
	{ "Group": "Mind", "Name": "Marin Karin", "MP": 8, "Potency": "-", "Element": "Mind", "Effect": "Attack 1 target with Mind; 40% chance to inflict Charm.", "Note": "" },
	{ "Group": "Mind", "Name": "Tentarafoo", "MP": 15, "Potency": 50, "Element": "Mind", "Effect": "Deal Mind damage to all targets; 20% chance to inflict Panic.", "Note": "" },
	{ "Group": "Nerve", "Name": "Shibaboo", "MP": 5, "Potency": "-", "Element": "Nerve", "Effect": "Attack 1 target with Nerve; 65% chance to Restrain.", "Note": "" },
	{ "Group": "Healing", "Name": "Dia", "MP": 3, "Potency": 10, "Element": "Healing", "Effect": "1 target recovers HP equal to total Power", "Note": "Automatically succeeds." },
	{ "Group": "Healing", "Name": "Diarama", "MP": 7, "Potency": 30, "Element": "Healing", "Effect": "1 target recovers HP equal to total Power", "Note": "Automatically succeeds." },
	{ "Group": "Healing", "Name": "Diarahan", "MP": 15, "Potency": "-", "Element": "Healing", "Effect": "1 target recovers all HP.", "Note": "Automatically succeeds." },
	{ "Group": "Healing", "Name": "Media", "MP": 12, "Potency": 5, "Element": "Healing", "Effect": "All allies recover HP equal to total Power.", "Note": "Automatically succeeds." },
	{ "Group": "Healing", "Name": "Mediarama", "MP": 20, "Potency": 25, "Element": "Healing", "Effect": "All allies recover HP equal to total Power.", "Note": "Automatically succeeds." },
	{ "Group": "Healing", "Name": "Mediarahan", "MP": 35, "Potency": "-", "Element": "Healing", "Effect": "All allies recover all HP.", "Note": "Automatically succeeds." },
	{ "Group": "Remedy", "Name": "Patra", "MP": 5, "Potency": "-", "Element": "Healing", "Effect": "Remove Restrain, Sleep, and Panic from 1 target.", "Note": "Automatically succeeds." },
	{ "Group": "Remedy", "Name": "Me Patra", "MP": 12, "Potency": "-", "Element": "Healing", "Effect": "Remove Restrain, Sleep, and Panic from all targets.", "Note": "Automatically succeeds." },
	{ "Group": "Remedy", "Name": "Mutudi", "MP": 5, "Potency": "-", "Element": "Healing", "Effect": "Remove Mute from 1 target.", "Note": "Automatically succeeds." },
	{ "Group": "Remedy", "Name": "Posumudi", "MP": 5, "Potency": "-", "Element": "Healing", "Effect": "Remove Poison from 1 target.", "Note": "Automatically succeeds." },
	{ "Group": "Remedy", "Name": "Paraladi", "MP": 5, "Potency": "-", "Element": "Healing", "Effect": "Remove Stun from 1 target.", "Note": "Automatically succeeds." },
	{ "Group": "Remedy", "Name": "Petradi", "MP": 5, "Potency": "-", "Element": "Healing", "Effect": "Remove Stone from 1 target.", "Note": "Automatically succeeds." },
	{ "Group": "Remedy", "Name": "Recarm", "MP": 20, "Potency": 10, "Element": "Healing", "Effect": "Revive 1 target; target recovers HP equal to total Power.", "Note": "Automatically succeeds." },
	{ "Group": "Remedy", "Name": "Samarecarm", "MP": 35, "Potency": "-", "Element": "Healing", "Effect": "Revive 1 target; target recovers all HP.", "Note": "Automatically succeeds." },
	{ "Group": "Remedy", "Name": "Recarmdra", "MP": 0, "Potency": "-", "Element": "Healing", "Effect": "All allies recover all HP and MP.  After, user loses all HP and dies.", "Note": "Automatically succeeds." },
	{ "Group": "Debuff", "Name": "Tarunda", "MP": 20, "Potency": "-", "Element": "Support", "Effect": "All enemies reduce both their physical and magical power by 1d10; stacks until -40.  Offset by Tarukaja/Makakaja.", "Note": "Automatically succeeds." },
	{ "Group": "Debuff", "Name": "Sukunda", "MP": 12, "Potency": "-", "Element": "Support", "Effect": "All enemies reduce their hit rate and dodge rate by 1d10; stacks until -40.  Offset by Sukukaja.", "Note": "Automatically succeeds." },
	{ "Group": "Debuff", "Name": "Rakunda", "MP": 12, "Potency": "-", "Element": "Support", "Effect": "All enemies reduce their resistances by 1d10; stacks until -40.  Offset by Rakukaja.", "Note": "Automatically succeeds." },
	{ "Group": "Debuff", "Name": "Dekunda", "MP": 10, "Potency": "-", "Element": "Support", "Effect": "Remove the effect of all \"-nda\" debuff spells from all allies.  Returns negative values to 0.", "Note": "Automatically succeeds." },
	{ "Group": "Buff", "Name": "Tarukaja", "MP": 12, "Potency": "-", "Element": "Support", "Effect": "All allies improve their physical power by 1d10; stacks until +40.  Offset by Tarunda.", "Note": "Automatically succeeds." },
	{ "Group": "Buff", "Name": "Sukukaja", "MP": 12, "Potency": "-", "Element": "Support", "Effect": "All allies improve their hit rate and dodge rate by 1d10; stacks until +40.  Offset by Sukunda.", "Note": "Automatically succeeds." },
	{ "Group": "Buff", "Name": "Rakukaja", "MP": 12, "Potency": "-", "Element": "Support", "Effect": "All allies improve their resistances by 1d10; stacks until +40.  Offset by Rakunda.", "Note": "Automatically succeeds." },
	{ "Group": "Buff", "Name": "Makakaja", "MP": 12, "Potency": "-", "Element": "Support", "Effect": "All allies improve their magical power by 1d10; stacks until +40.  Offset by Tarunda.", "Note": "Automatically succeeds." },
	{ "Group": "Buff", "Name": "Dekaja", "MP": 10, "Potency": "-", "Element": "Support", "Effect": "Remove the effect of all \"-kaja\" buff spells from all enemies.  Returns positive values to 0.", "Note": "Automatically succeeds." },
	{ "Group": "Support", "Name": "Makatora", "MP": 10, "Potency": "-", "Element": "Support", "Effect": "1 ally recovers 10 MP.", "Note": "Automatically succeeds." },
	{ "Group": "Support", "Name": "Tetraja", "MP": 15, "Potency": "-", "Element": "Support", "Effect": "All allies gain Null Light and Null Dark.  However, after this effect nullifies one attack for an ally, they return to their normal affinity.", "Note": "Automatically succeeds." },
	{ "Group": "Support", "Name": "Makarakarn", "MP": 45, "Potency": "-", "Element": "Support", "Effect": "Until the end of the next round, all allies Repel Magic.", "Note": "Automatically succeeds." },
	{ "Group": "Support", "Name": "Tetrakarn", "MP": 45, "Potency": "-", "Element": "Support", "Effect": "Until the end of the next round, all allies Repel Phys.", "Note": "Automatically succeeds." },
	{ "Group": "Support", "Name": "Trafuri", "MP": 25, "Potency": "-", "Element": "Unique", "Effect": "Escapes from combat.  Cannot be used during a boss fight.", "Note": "Automatically succeeds." },
	{ "Group": "Support", "Name": "Estoma", "MP": 40, "Potency": "-", "Element": "Unique", "Effect": "Until the next New phase, demons of a level lower than the user will not appear.  Does not affect bosses.", "Note": "Automatically succeeds." },
	{ "Group": "Support", "Name": "Riberama", "MP": 8, "Potency": "-", "Element": "Unique", "Effect": "Until the next New phase, doubles the random encounter rate.", "Note": "Automatically succeeds." },
	{ "Group": "Support", "Name": "Liftoma", "MP": 12, "Potency": "-", "Element": "Unique", "Effect": "Until the next New phase, damage zones have no effect.", "Note": "Automatically succeeds." },
	{ "Group": "Support", "Name": "Lightoma", "MP": 10, "Potency": "-", "Element": "Unique", "Effect": "Until the next New phase, dark zones have no effect.", "Note": "Automatically succeeds." },
	{ "Group": "Info", "Name": "Analyze", "MP": 0, "Potency": "-", "Element": "Almighty", "Effect": "Make a power roll, adding the user's level to the roll.  If this roll is equal to or higher than the target demon's level, learn all info in their stat block.  This skill cannot be used on bosses.  No check is necessary during combat.  Out of combat, this skill can be used to gather info.  Make a check in that case.  If successful, learn about the demon in question.", "Note": "Automatically succeeds in combat.  Roll outside of combat." },
	{ "Group": "Fire", "Name": "Hellfire", "MP": 18, "Potency": 30, "Element": "Fire", "Effect": "Deals Fire damage to all targets.", "Note": "" },
	{ "Group": "Fire", "Name": "Prominence", "MP": 30, "Potency": 80, "Element": "Fire", "Effect": "Deals Fire damage to all targets.", "Note": "" },
	{ "Group": "Fire", "Name": "Ragnarok", "MP": 30, "Potency": 120, "Element": "Fire", "Effect": "Deals Fire damage to all targets.", "Note": "Surt only." },
	{ "Group": "Ice", "Name": "Glacial Blast", "MP": 25, "Potency": 65, "Element": "Ice", "Effect": "Deal Ice damage to all targets; 10% chance to inflict Freeze.", "Note": "" },
	{ "Group": "Ice", "Name": "Icy Death", "MP": 0, "Potency": 20, "Element": "Ice", "Effect": "Deal Ice damage to all targets; 10% chance to inflict Freeze.", "Note": "Forneus only." },
	{ "Group": "Elec", "Name": "Shock", "MP": 9, "Potency": 5, "Element": "Electric", "Effect": "Deal Electric damage to all targets; 10% chance to inflict Shock.", "Note": "" },
	{ "Group": "Elec", "Name": "Bolt Storm", "MP": 25, "Potency": 65, "Element": "Electric", "Effect": "Deal Electric damage to all targets; 10% chance to inflict Shock.", "Note": "" },
	{ "Group": "Force", "Name": "Tornado", "MP": 25, "Potency": 65, "Element": "Force", "Effect": "Deal Force damage to all targets; 30% chance to Instant Kill Stoned targets.", "Note": "" },
	{ "Group": "Force", "Name": "Wind Cutter", "MP": 13, "Potency": 60, "Element": "Force", "Effect": "Deal Force damage to 1 target; 50% chance to Instant Kill a Stoned target.", "Note": "" },
	{ "Group": "Force", "Name": "Wet Wind", "MP": 30, "Potency": 120, "Element": "Force", "Effect": "Deal Force damage to all targets; 30% chance to Instant Kill Stoned targets.", "Note": "" },
	{ "Group": "Almighty", "Name": "Deathtouch", "MP": 5, "Potency": 10, "Element": "Almighty", "Effect": "Drain HP from 1 target, and caster recovers HP.", "Note": "" },
	{ "Group": "Almighty", "Name": "Mana Drain", "MP": 2, "Potency": 0, "Element": "Almighty", "Effect": "Drain MP from 1 target, and caster recovers MP.", "Note": "" },
	{ "Group": "Almighty", "Name": "Life Drain", "MP": 10, "Potency": 30, "Element": "Almighty", "Effect": "Drain HP from 1 target, and the caster recovers HP.  Then, drains an equal amount of MP from the same target, and the caster recovers MP.", "Note": "" },
	{ "Group": "Almighty", "Name": "Sol Niger", "MP": 0, "Potency": "-", "Element": "Almighty", "Effect": "All targets are reduced to 1 HP.", "Note": "Aciel only." },
	{ "Group": "Almighty", "Name": "God's Curse", "MP": 0, "Potency": "-", "Element": "Almighty", "Effect": "60% chance to inflict ailment to all targets.  Roll 1d10: 1-2: Charm; 3-4: Panic; 5-6: Sleep; 7-8: Restrain; 9-10: Stun.", "Note": "Samael only." },
	{ "Group": "Almighty", "Name": "Hell's Call", "MP": 0, "Potency": "-", "Element": "Almighty", "Effect": "May only target those who have not heeded the Tyrant's words. 70% chance to Instant Kill 1 target.  May not be used for multi-actions.", "Note": "Ahriman only." },
	{ "Group": "Almighty", "Name": "Apocalypse", "MP": 0, "Potency": 68, "Element": "Almighty", "Effect": "Deal Almighty damage to all targets.", "Note": "Ahriman only." },
	{ "Group": "Almighty", "Name": "Vast Light", "MP": 0, "Potency": 50, "Element": "Almighty", "Effect": "Deal Almighty damage to all targets.", "Note": "Kagutsuchi only." },
	{ "Group": "Almighty", "Name": "Infinite Light", "MP": 0, "Potency": 100, "Element": "Almighty", "Effect": "Deal Almighty damage to all targets.", "Note": "Kagutsuchi only." },
	{ "Group": "Light", "Name": "Thunderclap", "MP": 12, "Potency": "-", "Element": "Light", "Effect": "Attacks all targets with Light; targets hit are reduced to half their current HP.  Fate points cannot reduce this amount.", "Note": "" },
	{ "Group": "Light", "Name": "Holy Wrath", "MP": 36, "Potency": "-", "Element": "Light", "Effect": "Attacks all targets with Light; targets hit are reduced to 20% of their current HP.  Fate points cannot reduce this amount.", "Note": "" },
	{ "Group": "Light", "Name": "Godly Light", "MP": 10, "Potency": "-", "Element": "Light", "Effect": "Attacks 1 target with Light; if hit, the target is reduced to 20% of their current HP.  Fate points cannot reduce this amount.", "Note": "" },
	{ "Group": "Light", "Name": "Violet Flash", "MP": 10, "Potency": 50, "Element": "Light", "Effect": "Deal Light damage to 1 target.", "Note": "Actual name of the skill." },
	{ "Group": "Light", "Name": "Violent Flash", "MP": 10, "Potency": 50, "Element": "Light", "Effect": "Deal Light damage to 1 target.", "Note": "Skill is actually Violet Flash." },
	{ "Group": "Light", "Name": "Radiance", "MP": 30, "Potency": 50, "Element": "Light", "Effect": "Deal Light damage to all targets.", "Note": "" },
	{ "Group": "Light", "Name": "Starlight", "MP": 22, "Potency": 35, "Element": "Light", "Effect": "Deal Light damage to all targets.", "Note": "Kurama Tengu only." },
	{ "Group": "Dark", "Name": "Hell Gaze", "MP": 10, "Potency": "-", "Element": "Dark", "Effect": "Attack 1 target with Dark; 70% chance to Instant Kill.", "Note": "" },
	{ "Group": "Dark", "Name": "Evil Gaze", "MP": 8, "Potency": "-", "Element": "Dark", "Effect": "Attack 1 target with Dark; if hit, the target is reduced to 1 HP.  Fate points cannot reduce this amount.", "Note": "" },
	{ "Group": "Dark", "Name": "Stone Gaze", "MP": 6, "Potency": "-", "Element": "Dark", "Effect": "Attack 1 target with Dark; 50% chance to inflict Stone.", "Note": "" },
	{ "Group": "Dark", "Name": "Mute Gaze", "MP": 5, "Potency": "-", "Element": "Dark", "Effect": "Attack 1 target with Dark; 40% chance to inflict Mute.", "Note": "" },
	{ "Group": "Ruin", "Name": "Makajam", "MP": 4, "Potency": "-", "Element": "Ruin", "Effect": "Attack 1 target with Ruin; 40% chance to inflict Mute.", "Note": "" },
	{ "Group": "Ruin", "Name": "Makajamaon", "MP": 11, "Potency": "-", "Element": "Ruin", "Effect": "Attack all targets with Ruin; 20% chance to inflict Mute.", "Note": "" },
	{ "Group": "Ruin", "Name": "Dismal Tune", "MP": 30, "Potency": 50, "Element": "Ruin", "Effect": "Deal Ruin damage to all targets; 10% chance to inflict Mute.", "Note": "" },
	{ "Group": "Ruin", "Name": "Domination", "MP": 0, "Potency": 0, "Element": "Ruin", "Effect": "Attack 1 target with Ruin; drains HP & MP equal to total Power, and Noah recovers the same amount of HP & MP.", "Note": "Noah only." },
	{ "Group": "Ruin", "Name": "Bael's Curse", "MP": 0, "Potency": "-", "Element": "Ruin", "Effect": "Attack 1 target with Ruin; 60% chance to inflict Fly; target becomes weak to Phys.", "Note": "Bael only." },
	{ "Group": "Mind", "Name": "Lullaby", "MP": 6, "Potency": "-", "Element": "Mind", "Effect": "Attack 1 target with Mind; 70% chance to inflict Sleep.", "Note": "" },
	{ "Group": "Mind", "Name": "Eternal Rest", "MP": 16, "Potency": "-", "Element": "Mind", "Effect": "Attack 1 target with Mind; Instant Kill all Sleeping targets.", "Note": "" },
	{ "Group": "Mind", "Name": "Sexy Gaze", "MP": 5, "Potency": "-", "Element": "Mind", "Effect": "Attack 1 target with Mind; 50% chance to inflict Charm.", "Note": "" },
	{ "Group": "Mind", "Name": "Allure", "MP": 13, "Potency": "-", "Element": "Mind", "Effect": "Attack all targets with Mind; 40% chance to inflict Charm.", "Note": "" },
	{ "Group": "Mind", "Name": "Sonic Wave", "MP": 9, "Potency": "-", "Element": "Mind", "Effect": "Attack all targets with Mind; 20% chance to inflict Panic.", "Note": "" },
	{ "Group": "Mind", "Name": "Panic Voice", "MP": 8, "Potency": "-", "Element": "Mind", "Effect": "Attack all targets with Mind; 30% chance to inflict Panic.", "Note": "" },
	{ "Group": "Mind", "Name": "Intoxicate", "MP": 15, "Potency": "-", "Element": "Mind", "Effect": "Attack all targets with Mind; 50% chance to inflict Panic.", "Note": "Mada only." },
	{ "Group": "Mind", "Name": "Wild Dance", "MP": 18, "Potency": "-", "Element": "Mind", "Effect": "Attack all targets with Mind; 60% chance to inflict Panic.", "Note": "Fiends only." },
	{ "Group": "Mind", "Name": "Mirage", "MP": 0, "Potency": 30, "Element": "Mind", "Effect": "Attack all targets with Mind; 20% chance to inflict Panic.", "Note": "Mizuchi only." },
	{ "Group": "Nerve", "Name": "Stun Gaze", "MP": 5, "Potency": "-", "Element": "Nerve", "Effect": "Attack 1 target with Nerve; 40% chance to inflict Stun.", "Note": "" },
	{ "Group": "Nerve", "Name": "Binding Cry", "MP": 14, "Potency": 5, "Element": "Nerve", "Effect": "Deal Nerve damage to all targets; 20% chance to inflict Restrain.", "Note": "" },
	{ "Group": "Healing", "Name": "Prayer", "MP": 50, "Potency": "-", "Element": "Healing", "Effect": "All allies recover all HP, and they remove all ailments other than Fly.", "Note": "Automatically succeeds in combat.  Roll outside of combat." },
	{ "Group": "Debuff", "Name": "War Cry", "MP": 40, "Potency": 0, "Element": "Support", "Effect": "All enemies reduce both their physical and magical power by 1d10; stacks until -40.  Offset by Tarukaja/Makakaja.", "Note": "" },
	{ "Group": "Debuff", "Name": "Provoke", "MP": 20, "Potency": 0, "Element": "Support", "Effect": "All enemies reduce their resistances by 1d10 and increase both their physical and magical power by the same amount.  The debuff stacks until -40 and is offset by Rakukaja; the buffs stack until +40 and are offset by Tarunda.", "Note": "" },
	{ "Group": "Debuff", "Name": "Debilitate", "MP": 48, "Potency": 0, "Element": "Support", "Effect": "All enemies reduce their physical power, magical power, hit rate, physical resist, and magical resist by 1d10; stacks until -40.  Offset by Tarukaja, Rakukaja, Sukukaja, and Makakaja.", "Note": "" },
	{ "Group": "Support", "Name": "Focus", "MP": 5, "Potency": "-", "Element": "Unique", "Effect": "The caster doubles the total power of their next basic strike or physical attack.  The check for this auto-succeeds.", "Note": "" },
	{ "Group": "Support", "Name": "Beast Eye", "MP": 0, "Potency": "-", "Element": "Unique", "Effect": "", "Note": "" },
	{ "Group": "Support", "Name": "Dragon Eye", "MP": 0, "Potency": "-", "Element": "Unique", "Effect": "", "Note": "" },
	{ "Group": "Support", "Name": "Foul Union", "MP": 0, "Potency": "-", "Element": "Unique", "Effect": "", "Note": "" },
	{ "Group": "Support", "Name": "Replicate", "MP": 0, "Potency": "-", "Element": "Unique", "Effect": "", "Note": "" },
	{ "Group": "Support", "Name": "Conjuration", "MP": 0, "Potency": "-", "Element": "Unique", "Effect": "", "Note": "" },
	{ "Group": "Support", "Name": "Aurora", "MP": 0, "Potency": "-", "Element": "Unique", "Effect": "", "Note": "" },
	{ "Group": "Support", "Name": "Divine Will", "MP": 0, "Potency": "-", "Element": "Unique", "Effect": "", "Note": "" },
	{ "Group": "Support", "Name": "Phase Shift", "MP": 0, "Potency": "-", "Element": "Unique", "Effect": "", "Note": "" },
	{ "Group": "Support", "Name": "Gather", "MP": 0, "Potency": "-", "Element": "Unique", "Effect": "", "Note": "" },
	{ "Group": "Support", "Name": "Night Howls", "MP": 0, "Potency": "-", "Element": "Unique", "Effect": "", "Note": "" },
	{ "Group": "Support", "Name": "Wild Laughter", "MP": 0, "Potency": "-", "Element": "Unique", "Effect": "", "Note": "" },
	{ "Group": "Gun", "Name": "Double Tap", "MP": 8, "Potency": "-", "Element": "Physical", "Effect": "In place of a normal action, shoot twice.", "Note": "" },
	{ "Group": "Gun", "Name": "Pinhole", "MP": 10, "Potency": "-", "Element": "Physical", "Effect": "Make an attack with a firearm using Agility.  Your target treats their resistance and dodge rate as being halved for this attack.", "Note": "" },
	{ "Group": "Breath", "Name": "Fire Breath", "HP": 9, "Potency": 10, "Element": "Fire", "Effect": "Deal Fire damage to all enemies.", "Note": "" },
	{ "Group": "Breath", "Name": "Ice Breath", "HP": 9, "Potency": 5, "Element": "Ice", "Effect": "Deal Ice damage to all enemies; 10% chance to inflict Freeze.", "Note": "" },
	{ "Group": "Breath", "Name": "Toxic Cloud", "HP": 8, "Potency": 5, "Element": "Ruin", "Effect": "Deal Ruin damage to all enemies; 20% chance to inflict Poison.", "Note": "" },
	{ "Group": "Breath", "Name": "Wing Buffet", "HP": 9, "Potency": 5, "Element": "Force", "Effect": "Deal Force damage to all enemies; 30% chance to Instant Kill Stoned targets.", "Note": "" },
	{ "Group": "Debuff", "Name": "Fog Breath", "MP": 30, "Potency": "-", "Element": "Support", "Effect": "Reduce the dodge rate and hit rate for all enemies by 1d10; stacks to -40.  Offset by Sukukaja.", "Note": "" },
	{ "Group": "Lunge", "Name": "Lunge", "HP": 10, "Potency": 10, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy.", "Note": "" },
	{ "Group": "Lunge", "Name": "Hell Thrust", "HP": 20, "Potency": 25, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy.", "Note": "" },
	{ "Group": "Lunge", "Name": "Berserk", "HP": 15, "Potency": 10, "Element": "Physical", "Effect": "Deal Phys damage to all enemies.", "Note": "" },
	{ "Group": "Lunge", "Name": "Tempest", "HP": 25, "Potency": 30, "Element": "Physical", "Effect": "Deal Phys damage to all enemies.", "Note": "" },
	{ "Group": "Lunge", "Name": "Hades Blast", "HP": 33, "Potency": 50, "Element": "Physical", "Effect": "Deal Phys damage to all enemies.", "Note": "" },
	{ "Group": "Weapon", "Name": "Heat Wave", "HP": 13, "Potency": 22, "Element": "Physical", "Effect": "Deal Phys damage to all enemies.", "Note": "" },
	{ "Group": "Weapon", "Name": "Blight", "HP": 33, "Potency": 43, "Element": "Physical", "Effect": "Deal Phys damage to all enemies; 20% chance to inflict Poison.", "Note": "" },
	{ "Group": "Weapon", "Name": "Brutal Slash", "HP": 13, "Potency": 38, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy.", "Note": "" },
	{ "Group": "Weapon", "Name": "Hassohappa", "HP": 33, "Potency": 57, "Element": "Physical", "Effect": "Deal Phys damage to all enemies.", "Note": "" },
	{ "Group": "Weapon", "Name": "Dark Sword", "HP": 20, "Potency": 46, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy; 40% chance to inflict Mute.", "Note": "" },
	{ "Group": "Weapon", "Name": "Stasis Blade", "HP": 20, "Potency": 45, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy; 60% chance to inflict Restrain.", "Note": "" },
	{ "Group": "Weapon", "Name": "Mighty Gust", "HP": 13, "Potency": 33, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy.", "Note": "" },
	{ "Group": "Weapon", "Name": "Deathbound", "HP": 25, "Potency": 45, "Element": "Physical", "Effect": "Deal Phys damage to all enemies.", "Note": "" },
	{ "Group": "Weapon", "Name": "Guillotine", "HP": 17, "Potency": 40, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy; 40% chance to inflict Stun.", "Note": "" },
	{ "Group": "Weapon", "Name": "Chaos Blade", "HP": 33, "Potency": 43, "Element": "Physical", "Effect": "Deal Phys damage to all targets; 30% chance to inflict Panic.", "Note": "" },
	{ "Group": "Spike", "Name": "Needle Rush", "HP": 10, "Potency": 21, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy.", "Note": "" },
	{ "Group": "Spike", "Name": "Stun Needle", "HP": 7, "Potency": 10, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy; 40% chance to inflict Stun.", "Note": "" },
	{ "Group": "Spike", "Name": "Toxic Sting", "HP": 7, "Potency": 10, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy; 40% chance to inflict Poison.", "Note": "" },
	{ "Group": "Spike", "Name": "Arid Needle", "HP": 13, "Potency": 10, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy; 50% chance to inflict Stone.", "Note": "" },
	{ "Group": "Claw", "Name": "Feral Claw", "HP": 6, "Potency": 10, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy.", "Note": "" },
	{ "Group": "Claw", "Name": "Venom Claw", "HP": 17, "Potency": 21, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy; 40% chance to inflict Poison.", "Note": "" },
	{ "Group": "Claw", "Name": "Stun Claw", "HP": 17, "Potency": 24, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy; 40% chance to inflict Stun.", "Note": "" },
	{ "Group": "Claw", "Name": "Iron Claw", "HP": 15, "Potency": 36, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy.", "Note": "" },
	{ "Group": "Fang", "Name": "Feral Bite", "HP": 13, "Potency": 24, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy.", "Note": "" },
	{ "Group": "Fang", "Name": "Venom Bite", "HP": 17, "Potency": 21, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy; 40% chance to inflict Poison.", "Note": "Amaterasu only." },
	{ "Group": "Fang", "Name": "Charm Bite", "HP": 17, "Potency": 21, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy; 50% chance to inflict Charm.", "Note": "Amaterasu only." },
	{ "Group": "Fang", "Name": "Stone Bite", "HP": 20, "Potency": 24, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy; 50% chance to inflict Stone.", "Note": "" },
	{ "Group": "Fang", "Name": "Stun Bite", "HP": 17, "Potency": 24, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy; 40% chance to inflict Stun.", "Note": "" },
	{ "Group": "Fang", "Name": "Hell Fang", "HP": 15, "Potency": 36, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy.", "Note": "Kurama Tengu only." },
	{ "Group": "Unique", "Name": "Last Resort", "HP": "All", "Potency": 24, "Element": "Physical", "Effect": "In exchange for the caster dying, deal Phys damage to all allies and all enemies.", "Note": "" },
	{ "Group": "Unique", "Name": "Sacrifice", "HP": "All", "Potency": 44, "Element": "Physical", "Effect": "In exchange for the caster dying, deal Phys damage to all enemies.", "Note": "" },
	{ "Group": "Unique", "Name": "Kamikaze", "HP": "All", "Potency": 78, "Element": "Physical", "Effect": "In exchange for the caster dying, deal Phys damage to 1 enemy.", "Note": "" },
	{ "Group": "Exclusive", "Name": "Earthquake", "HP": 100, "Potency": 24, "Element": "Physical", "Effect": "Deal Phys damage to all enemies.", "Note": "Skadi only." },
	{ "Group": "Exclusive", "Name": "Foul Havoc", "HP": 10, "Potency": 44, "Element": "Physical", "Effect": "Deal Phys damage to all enemies.", "Note": "Specter only." },
	{ "Group": "Exclusive", "Name": "Tentacle", "HP": 10, "Potency": 78, "Element": "Physical", "Effect": "Deal Phys damage to all enemies.", "Note": "Ahriman only." },
	{ "Group": "Fiend", "Name": "Divine Shot", "HP": 13, "Potency": 30, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy.", "Note": "Fiends only." },
	{ "Group": "Fiend", "Name": "Xeros Beat", "HP": 40, "Potency": 18, "Element": "Physical", "Effect": "Deal Phys damage to all enemies; 30% chance to inflict Restrain.", "Note": "Fiends only." },
	{ "Group": "Fiend", "Name": "Magma Axis", "HP": 15, "Potency": 28, "Element": "Physical", "Effect": "Deal Fire damage to 1 enemy.", "Note": "Fiends only." },
	{ "Group": "Fiend", "Name": "Oni-Kagura", "HP": 30, "Potency": 25, "Element": "Physical", "Effect": "Deal Phys damage to all enemies.", "Note": "Fiends only." },
	{ "Group": "Fiend", "Name": "Deadly Fury", "HP": 33, "Potency": 20, "Element": "Physical", "Effect": "Deal Phys damage to all enemies.  For this check only, treat critical rate as 20% of the TN.  Does not stack with Might.", "Note": "Fiends only." },
	{ "Group": "Fiend", "Name": "Javelin Rain", "HP": 40, "Potency": 21, "Element": "Physical", "Effect": "Deal Phys damage to all enemies; 20% chance to inflict Mute.", "Note": "Fiends only." },
	{ "Group": "Fiend", "Name": "Spiral Viper", "HP": 20, "Potency": 42, "Element": "Physical", "Effect": "Deal Phys damage to 1 enemy.", "Note": "Fiends only." },
	{ "Group": "Fiend", "Name": "Gaea Rage", "HP": 33, "Potency": 27, "Element": "Physical", "Effect": "Deal Phys damage to all enemies.", "Note": "Fiends only." },
	{ "Group": "Fiend", "Name": "Freikugel", "HP": 17, "Potency": 45, "Element": "Almighty", "Effect": "Deal Almighty damage to 1 enemy.", "Note": "Fiends only." },
	{ "Group": "Amplify", "Name": "Life Bonus", "Potency": "-", "Element": "", "Effect": "Increase HP multiplier by 1.", "Note": "" },
	{ "Group": "Amplify", "Name": "Life Gain", "Potency": "-", "Element": "", "Effect": "Increase HP multiplier by 2.", "Note": "" },
	{ "Group": "Amplify", "Name": "Life Surge", "Potency": "-", "Element": "", "Effect": "Increase HP multiplier by 3.", "Note": "" },
	{ "Group": "Amplify", "Name": "Mana Bonus", "Potency": "-", "Element": "", "Effect": "Increase MP multiplier by 1.", "Note": "" },
	{ "Group": "Amplify", "Name": "Mana Gain", "Potency": "-", "Element": "", "Effect": "Increase MP multiplier by 2.", "Note": "" },
	{ "Group": "Amplify", "Name": "Mana Surge", "Potency": "-", "Element": "", "Effect": "Increase MP multiplier by 3.", "Note": "" },
	{ "Group": "Affinity", "Name": "Anti-Phys", "Potency": "-", "Element": "", "Effect": "Gain Strong against Phys attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Anti-Fire", "Potency": "-", "Element": "", "Effect": "Gain Strong against Fire attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Anti-Ice", "Potency": "-", "Element": "", "Effect": "Gain Strong against Ice attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Anti-Elec", "Potency": "-", "Element": "", "Effect": "Gain Strong against Elec attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Anti-Force", "Potency": "-", "Element": "", "Effect": "Gain Strong against Force attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Anti-Light", "Potency": "-", "Element": "", "Effect": "Gain Strong against Light attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Anti-Dark", "Potency": "-", "Element": "", "Effect": "Gain Strong against Dark attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Anti-Ruin", "Potency": "-", "Element": "", "Effect": "Gain Strong against Ruin attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Anti-Nerve", "Potency": "-", "Element": "", "Effect": "Gain Strong against Nerve attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Anti-Mind", "Potency": "-", "Element": "", "Effect": "Gain Strong against Mind attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Null Phys", "Potency": "-", "Element": "", "Effect": "Gain Null against Phys attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Null Fire", "Potency": "-", "Element": "", "Effect": "Gain Null against Fire attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Null Ice", "Potency": "-", "Element": "", "Effect": "Gain Null against Ice attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Null Elec", "Potency": "-", "Element": "", "Effect": "Gain Null against Elec attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Null Force", "Potency": "-", "Element": "", "Effect": "Gain Null against Force attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Null Light", "Potency": "-", "Element": "", "Effect": "Gain Null against Light attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Null Dark", "Potency": "-", "Element": "", "Effect": "Gain Null against Dark attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Null Ruin", "Potency": "-", "Element": "", "Effect": "Gain Null against Ruin attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Null Nerve", "Potency": "-", "Element": "", "Effect": "Gain Null against Nerve attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Null Mind", "Potency": "-", "Element": "", "Effect": "Gain Null against Mind attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Phys Drain", "Potency": "-", "Element": "", "Effect": "Gain Drain against Phys attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Fire Drain", "Potency": "-", "Element": "", "Effect": "Gain Drain against Fire attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Ice Drain", "Potency": "-", "Element": "", "Effect": "Gain Drain against Ice attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Elec Drain", "Potency": "-", "Element": "", "Effect": "Gain Drain against Elec attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Force Drain", "Potency": "-", "Element": "", "Effect": "Gain Drain against Force attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Light Drain", "Potency": "-", "Element": "", "Effect": "Gain Drain against Light attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Dark Drain", "Potency": "-", "Element": "", "Effect": "Gain Drain against Dark attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Ruin Drain", "Potency": "-", "Element": "", "Effect": "Gain Drain against Ruin attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Nerve Drain", "Potency": "-", "Element": "", "Effect": "Gain Drain against Nerve attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Mind Drain", "Potency": "-", "Element": "", "Effect": "Gain Drain against Mind attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Phys Repel", "Potency": "-", "Element": "", "Effect": "Gain Repel against Phys attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Fire Repel", "Potency": "-", "Element": "", "Effect": "Gain Repel against Fire attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Ice Repel", "Potency": "-", "Element": "", "Effect": "Gain Repel against Ice attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Elec Repel", "Potency": "-", "Element": "", "Effect": "Gain Repel against Elec attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Force Repel", "Potency": "-", "Element": "", "Effect": "Gain Repel against Force attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Light Repel", "Potency": "-", "Element": "", "Effect": "Gain Repel against Light attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Dark Repel", "Potency": "-", "Element": "", "Effect": "Gain Repel against Dark attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Ruin Repel", "Potency": "-", "Element": "", "Effect": "Gain Repel against Ruin attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Nerve Repel", "Potency": "-", "Element": "", "Effect": "Gain Repel against Nerve attacks.", "Note": "" },
	{ "Group": "Affinity", "Name": "Mind Repel", "Potency": "-", "Element": "", "Effect": "Gain Repel against Mind attacks.", "Note": "" },
	{ "Group": "Attack", "Name": "Might", "Potency": "-", "Element": "", "Effect": "When making basic strikes or using physical attack skills, critical hits happen at 20% (1/5th) of the TN.", "Note": "" },
	{ "Group": "Attack", "Name": "Drain Attack", "Potency": "-", "Element": "", "Effect": "When making a basic strike, recover HP equal to 25% of the damage dealt to the target.", "Note": "" },
	{ "Group": "Attack", "Name": "Attack All", "Potency": "-", "Element": "", "Effect": "Basic strikes always target all enemies.  This does not apply to Counter, Retaliate, or Avenge.", "Note": "" },
	{ "Group": "Attack", "Name": "Counter", "Potency": "-", "Element": "", "Effect": "When hit with a Phys effect, 50% chance to make a basic strike as a counterattack.", "Note": "" },
	{ "Group": "Attack", "Name": "Retaliate", "Potency": "-", "Element": "", "Effect": "When hit with a Phys effect, 50% chance to make a basic strike as a counterattack.  Damage dealt is doubled.", "Note": "" },
	{ "Group": "Attack", "Name": "Avenge", "Potency": "-", "Element": "", "Effect": "When hit with a Phys effect, 50% chance to make a basic strike as a counterattack.  Damage dealt is tripled.", "Note": "" },
	{ "Group": "Attack", "Name": "Fire Boost", "Potency": "-", "Element": "", "Effect": "Multiply the power of Fire attacks by 1.5x (before power roll).", "Note": "" },
	{ "Group": "Attack", "Name": "Ice Boost", "Potency": "-", "Element": "", "Effect": "Multiply the power of Ice attacks by 1.5x (before power roll).", "Note": "" },
	{ "Group": "Attack", "Name": "Elec Boost", "Potency": "-", "Element": "", "Effect": "Multiply the power of Elec attacks by 1.5x (before power roll).", "Note": "" },
	{ "Group": "Attack", "Name": "Force Boost", "Potency": "-", "Element": "", "Effect": "Multiply the power of Force attacks by 1.5x (before power roll).", "Note": "" },
	{ "Group": "Attack", "Name": "Powerful Spells", "Potency": "-", "Element": "", "Effect": "When using a spell or magical attack skill, add 1d10 to the power roll.", "Note": "" },
	{ "Group": "Attack", "Name": "Powerful Strikes", "Potency": "-", "Element": "", "Effect": "When making a basic strike or physical attack skill, add 1d10 to the power roll.", "Note": "" },
	{ "Group": "Unique", "Name": "Endure", "Potency": "-", "Element": "", "Effect": "When hit with an attack from an enemy that would reduce you to 0 HP, instead survive the attack with 1 HP.  1/combat only.  No effect when Stoned.", "Note": "" },
	{ "Group": "Unique", "Name": "Life Aid", "Potency": "-", "Element": "", "Effect": "After combat ends, recover 20% of max HP.", "Note": "" },
	{ "Group": "Unique", "Name": "Mana Aid", "Potency": "-", "Element": "", "Effect": "After combat ends, recover 20% of max MP.", "Note": "" },
	{ "Group": "Unique", "Name": "Victory Cry", "Potency": "-", "Element": "", "Effect": "After combat ends, completely recover HP and MP.", "Note": "" },
	{ "Group": "Unique", "Name": "Lucky Find", "Potency": "-", "Element": "", "Effect": "After combat ends, make a Luck check to gain an item off the Item Acquisition table.", "Note": "" },
	{ "Group": "Unique", "Name": "Mind's Eye", "Potency": "-", "Element": "", "Effect": "When making an awareness check against an ambush, gain +20% to the TN.", "Note": "" },
	{ "Group": "Human", "Name": "Good Instincts", "Potency": "-", "Element": "", "Effect": "When making a check (usually Luck) to notice things, gain +10% to the TN.", "Note": "" },
	{ "Group": "Human", "Name": "Sure Shot", "Potency": "-", "Element": "", "Effect": "When Shooting, gain +10% to the hit rate.  Apply this bonus before multi-attacking.", "Note": "" },
	{ "Group": "Human", "Name": "Item Pro", "Potency": "-", "Element": "", "Effect": "When using items, add 1d10 to the power roll.", "Note": "" },
	{ "Group": "Human", "Name": "Luck Smiles", "Potency": "-", "Element": "", "Effect": "Completely nullify the effects of an attack on you.  1/scenario only.  May be learned multiple times, allowing you to use it an additional time per scenario each.", "Note": "" },
	{ "Group": "Human", "Name": "Once a Snake", "Potency": "-", "Element": "", "Effect": "Learn something useful, 1/scenario only.  May be learned multiple times, allowing you to use it an additional time per scenario each.", "Note": "" },
	{ "Group": "Human", "Name": "Expert Dodge", "Potency": "-", "Element": "", "Effect": "Gain +5% to the TN of dodge checks.", "Note": "" }
];

const talkSkills = [
	{ "Name": "Scout", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "Adult", "Subject": "Woman" } ],"Offend": [ { "Speaker": "Child", "Subject": "Woman" } ],"Effect": "Begin negotiation with 1 enemy demon.  When used to gather info, gains 1 demon's info." },
	{ "Name": "Kidnap", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "Youth / Adult", "Subject": "Child" } ],"Offend": [ { "Speaker": "Child", "Subject": "Youth, Adult" } ],"Effect": "Begin negotiation with 1 enemy demon.  When used to gather info, gains 1 demon's info." },
	{ "Name": "Seduce", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "Female + Youth", "Subject": "Male" } ],"Offend": [ { "Speaker": "Male", "Subject": "Male" } ],"Effect": "Begin negotiation with 1 enemy demon.  When used to gather info, gains 1 demon's info." },
	{ "Name": "Brainwash", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "Level higher than the subject's.", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "Begin negotiation with 1 enemy demon.  When used to gather info, may force the demon to believe 1 false info." },
	{ "Name": "Wooing", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "Male + Youth", "Subject": "Female" } ],"Offend": [ { "Speaker": "Male", "Subject": "Male" } ],"Effect": "Begin negotiation with 1 enemy demon.  If a demon using this skill has a higher level than their subject, add the following to impress types:  Female + Youth or Adult to Female + Child, and Female + Adult to Female + Youth." },
	{ "Name": "Beseech", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "Begin negotiation with 1 enemy demon.  If a demon using this skill has a lower level than their subject, there's a 65% chance to be treated as an impress type, and 25% chance to be treated as an offend type." },
	{ "Name": "Soul Recruit", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "Valkyrie", "Subject": "Male" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "Begin negotiation with 1 enemy demon.  May only be learned by Valkyrie." },
	{ "Name": "Mischief", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "Male", "Subject": "Female" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "Begin negotiation with 1 enemy demon.  May only be learned by Loki." },
	{ "Name": "Death Pact", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "Begin negotiation with 1 enemy demon.  May only be learned by Mitra.  If demand is refused and the subject does not leave, then has a 65% chance to inflict Stone on the subject.  Counts as an impress type to all demons that are capable of speech." },
	{ "Name": "Jive Talk", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "Begin negotiation with 1 enemy demon.  May approach Tyrant, Vile, Raptor, Wilder, Haunt, and Foul demons, which normally will not talk.  When used to gather info, may be used to gain info from Dark demons." },
	{ "Name": "Pester", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "Female + Youth", "Subject": "Male" }, { "Speaker": "Child", "Subject": "Adult / Youth" } ],"Offend": [ { "Speaker": "", "Subject": "Child" } ],"Effect": "Demand macca or items from 1 enemy demon." },	{ "Name": "Begging", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "Level lower than the subject's.", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "Demand macca or items from 1 enemy demon." },
	{ "Name": "Threaten", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "Level higher than the subject's.", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "Demand macca or items from 1 enemy demon." },
	{ "Name": "Stone Hunt", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "Demand 1 \"Rock\" item or gem from 1 enemy demon." },
	{ "Name": "Trade", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "Demand one item in exchange from another item from 1 enemy demon." },
	{ "Name": "Loan", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "Demand macca from 1 enemy demon.  20% chance to instead be extorted for 25% of your held money." },
	{ "Name": "Haggle", "Group": "Support", "Mod": "20%", "Use": "Support", "Impress": [ { "Speaker": "", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "When macca is demanded during a negotiation, reduce the amount demanded by half.  May only be used once per talk attempt." },
	{ "Name": "Arbitration", "Group": "Support", "Mod": "20%", "Use": "Support", "Impress": [ { "Speaker": "", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "When a subject would become angry during a talk attempt, smooth the subject's rage over and continue the conversation.  May only be used once per talk attempt." },
	{ "Name": "Maiden's Plea", "Group": "Support", "Mod": "20%", "Use": "Support", "Impress": [ { "Speaker": "", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "When a subject would become angry during a talk attempt, smooth the subject's rage over and continue the conversation.  May only be used once per talk attempt.  May only be learned by Kikuri-Hime.  Negotiation checks after this gain +20% TN." },
	{ "Name": "Detain", "Group": "Support", "Mod": "20%", "Use": "Support", "Impress": [ { "Speaker": "", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "When a subject would leave a conversation for a reason other than anger, the subject is instead detained, and the negotiation continues.  May only be used once per talk attempt." },
	{ "Name": "Connection", "Group": "Support", "Mod": "20%", "Use": "Support", "Impress": [ { "Speaker": "", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "May be used supportively when a speaker fails a Negotiation check.  The user of this skill must be of the same clan as the subject.  Treats conversation as Impress type." },
	{ "Name": "Flatter", "Group": "Support", "Mod": "20%", "Use": "Support", "Impress": [ { "Speaker": "Level lower than subject's.", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "May be used supportively when a speaker fails a Negotiation check." },
	{ "Name": "Persuade", "Group": "Support", "Mod": "20%", "Use": "Support", "Impress": [ { "Speaker": "", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "May be used supportively when a speaker fails a Negotiation check." },
	{ "Name": "Intimidate", "Group": "Support", "Mod": "20%", "Use": "Support", "Impress": [ { "Speaker": "Adult/Youth", "Subject": "Child" }, { "Speaker": "Level higher than the subject's.", "Subject": "" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "May be used supportively when a speaker fails a Negotiation check." },
	{ "Name": "Nag", "Group": "Support", "Mod": "20%", "Use": "Support", "Impress": [ { "Speaker": "Female + Youth / Adult", "Subject": "Male" }, { "Speaker": "Child", "Subject": "Youth / Adult" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "May be used supportively when a speaker fails a Negotiation check." },
	{ "Name": "Wine Party", "Group": "Support", "Mod": "20%", "Use": "Support", "Impress": [ { "Speaker": "Dionysus", "Subject": "Kishin / Brute" } ],"Offend": [ { "Speaker": "", "Subject": "" } ],"Effect": "May be used supportively when a speaker fails a Negotiation check.  All following Negotiation checks gain +20% TN." }
];

const gearSkills = [];

let lastSkillSortType = "";
let skillSortDirection = 1;

// Build a tabbed panel so that the player can swap between Skills / Talk Skills.
function DrawSkillsPane ()
{
	let skillPaneContainer = SkillsView ();
	let skillDataRow = DivRow ();
	let skillSelectionRow = DivRow();

	// Then build a box for Combat and a box for Talk (then later a box for Gear)
	let tabs = [ "Combat", "Talk", "Gear" ];

	let tabContainer = Container("SkillsTabContainer");
	let tabRow = DivRow();
	let contentRow = DivRow();

	AddChildren(tabContainer, [ tabRow, BuildSpacerRow(), contentRow ]);
	AddChildren(skillPaneContainer, tabContainer);

	tabs.forEach((tabName) => {
		let tab = Container("Skills" + tabName + "View");

		let tabCol = DivCol(1);
		tabCol.id = "skills_tab_" + tabName;
		tabCol.tabName = tabName;
		tabCol.tab = tab;
		tabCol.className += " unselectedTab";
		tabCol.addEventListener("click", () => { HighlightTab(tabCol, tabRow); });
		tabCol.appendChild (Text (tabName));
		tabCol.classList.add ("tab");

		tabRow.appendChild (tabCol);
		contentRow.appendChild (tab);
	});

	AssignRowsToCombatSkills();
	AssignRowsToGearSkills();

	AddChildren(document.getElementById("SkillsCombatView"), BuildCombatSkillTable ());
	AddChildren(document.getElementById("SkillsTalkView"), BuildTalkSkillTable ());
	AddChildren(document.getElementById("SkillsGearView"), BuildGearSkillTable ());

	AddChildren(skillPaneContainer, tabContainer);

	FillCombatSkillTable();

	HighlightTab(tabRow.firstChild, tabRow);
}

function AssignRowsToCombatSkills() {
	skills.forEach((skill) => {
		let tr = CE("tr");

		["Name", "Group", "Element", "Potency", "HP", "Effect", "Note"].forEach((column) => {
			let td = CE("td");

			if (column == "HP")
			{
				if (skill.HP !== undefined) {
					AddChildren(td, Text(skill.HP + " HP"));
				}
				else if (skill.MP !== undefined) {
					AddChildren(td, Text(skill.MP + " MP"));
				}
				else if (skill.HP === undefined && skill.MP === undefined) {
					AddChildren(td, Text("-"));
				}
			}
			else if (column != "Notes" && skill[column] === undefined) {
				AddChildren(td, Text("-"));
			}
			else if (column != "Notes") {
				AddChildren(td, Text(skill[column]));
			}

			if (td.hasChildNodes) {
				AddChildren(tr, td);
			}
		});

		skill.row = tr;
	});
}

// I only really need this if there are too many gear skills to just sort.  It can be ignored for now.
function AssignRowsToGearSkills() { }


function BuildCombatSkillTable() {
	let searchRow = BuildSkillSearch();

	let skillTableRow = DivRow();
	let skillTableCol = DivCol(12);
	skillTableCol.style.display = "inline-block";
	skillTableCol.style.height = "1000px";
	skillTableCol.style.overflowY = "auto";

	let skillTable = CE("table");
	skillTable.id = "SkillsCombatTable";
	skillTableCol.appendChild(skillTable);

	let header = CE("thead");
	let headerRow = CE("tr");
	["Name", "Group", "Element", "Potency", "Cost", "Effect", "Notes"].forEach((column) => {
		let th = CE("th");

		switch (column) {
			case "Name":
			case "Group":
			case "Element":
				th.style.width = "8%";
				break;
			case "Potency":
			case "Cost":
				th.style.width = "6%";
				break;
			case "Effect":
				th.style.width = "15%";
				th.style.wrap = "wrap";
				break;
			case "Notes":
				th.style.width = "10%";
				th.style.wrap = "wrap";
				break;
		}

		th.addEventListener("click", () => { SortSkillTables (column); });

		AddChildren(th, Text(column));
		AddChildren(headerRow, th);
	});

	let tbody = CE("tbody");

	AddChildren(header, headerRow);
	AddChildren(skillTable, [ header, tbody ]);
	AddChildren(skillTableRow, skillTableCol);
	return [ searchRow, skillTableRow ];
}

function BuildTalkSkillTable()
{
	let skillTableRow = DivRow();
	let skillTableCol = DivCol(12);
	skillTableCol.style.display = "inline-block";
	skillTableCol.style.height = "1000px";
	skillTableCol.style.overflowY = "auto";

	let skillTable = CE("table");
	skillTable.id = "SkillsTalkTable";
	skillTableCol.appendChild(skillTable);

	let header = CE("thead");
	let headerRow = CE("tr");

	/*
	{
		"Name": "Kidnap",
		"Group": "Approach",
		"Mod": "20%",
		"Use": "Approach",
		"Impress": [ { "Speaker": "Youth / Adult", "Subject": "Child" } ],
		"Offend": [ { "Speaker": "Child", "Subject": "Youth, Adult" } ],
		"Effect": "Begin negotiation with 1 enemy demon.  When used to gather info, gains 1 demon's info."
	},
	*/

	["Name", "Group", "Mod", "Use", "Impress Speaker", "Impress Subject", "Offend Speaker", "Offend Subject", "Effect"].forEach((column) => {
		let th = CE("th");

		switch (column) {
			case "Name":
			case "Group":
			case "Mod":
				th.style.width = "8%";
				break;
			case "Use":
			case "Impress Speaker":
			case "Impress Subject":
			case "Offend Speaker":
			case "Offend Subject":
				th.style.width = "6%";
				break;
			case "Effect":
				th.style.width = "15%";
				th.style.wrap = "wrap";
				break;
		}

		th.addEventListener("click", () => { SortTalkSkillTable(column); });

		AddChildren(th, Text(column));
		AddChildren(headerRow, th);
	});

	let tbody = CE("tbody");

	AddChildren(header, headerRow);
	AddChildren(skillTable, [header, tbody]);
	AddChildren(skillTableRow, skillTableCol);
	return skillTableRow;
}

function BuildGearSkillTable()
{
	return DivRow();
}

function FillTable (table, rowsArray, showCriteria, sortCriteria)
{
	// table is a DOM object.
	// rowsArray is an array with a 'row' property per element.
	// showCriteria is an array of functions.
	// sortCriteria is also an array of functions.

	DeleteAllChildren (table);

	let showRows = [ ];
	rowsArray.forEach ((row) => { showRows.push (row); });

	showCriteria.forEach ((func) =>
	{
		let testRows = [ ];

		showRows.forEach ((row) =>
		{
			if (func (row) !== null)
			{
				testRows.push (row);
			}
		});

		showRows = testRows;
	});

	if (sortCriteria.length > 0)
	{
		sortCriteria.forEach ((sortFunc) => showRows.sort (sortFunc));
	}

	showRows.forEach((row) => { AddChildren (table, row.row); });
}

function FillCombatSkillTable()
{
	let table = document.getElementById("SkillsCombatTable");
	let tbody = table.getElementsByTagName("tbody")[0];

	FillTable (
		tbody,
		skills,
		[
			(row) => {
				let contains = document.getElementById ("skill_search_Name").value.toLowerCase() ?? "";
				return contains == "" || row.Name.toLowerCase().indexOf(contains.toLowerCase()) > -1 ? row : null;
			},
			(row) => {
				let element = document.getElementById ("skill_search_Element").value;
				return element == "" || row.Element == element ? row : null;
			},
			(row) => {
				let costOperand = document.getElementById ("skill_search_Comparison").value;
				let costValue = document.getElementById ("skill_search_Cost").value;
				let costType = document.getElementById ("skill_search_HpMp").value;

				if (costType == "" || costValue == "")
				{
					return row;
				}
				else if (costType == "MP" && row.MP === undefined)
				{
					return null;
				}
				else if (costType == "HP" && row.HP === undefined && row.Name != "Basic Strike")
				{
					return null;
				}

				let cost = row.HP ?? row.MP;

				switch (costOperand)
				{
					case "≥":
						return cost >= costValue ? row : null;
					case ">":
						return cost > costValue ? row : null;
					case "=":
						return cost == costValue ? row : null;
					case "<":
						return cost < costValue ? row : null;
					case "≤":
						return cost <= costValue ? row : null;
					case "":
						return row;
				}
			},
			(row) => {
				let potency = document.getElementById ("skill_search_Potency").value;
				return potency == "" || row.Potency >= potency ? row : null;
			},
			(row) => {
				let effect = document.getElementById ("skill_search_Effect").value;
				return effect == "" || row.Effect.toLowerCase().indexOf (effect.toLowerCase()) > -1 ? row : null;
			}
		],
		[
			(rowA, rowB) =>
			{
				switch (lastSkillSortType)
				{
					case "Name":
					case "Group":
					case "Element":
					case "Potency":
					case "Cost":
					case "Effect":
				}
			}
		]
	);
}

function FillTalkSkillTable ()
{
	let table = document.getElementById("SkillsTalkTable");

	talkSkills.Sort((a, b) => { return a.Name < b.Name; });

	talkSkills.forEach((skill) => {
		let tr = CE("tr");

		// { "Name": "Kidnap", "Group": "Approach", "Mod": "20%", "Use": "Approach", "Impress": [ { "Speaker": "Youth / Adult", "Subject": "Child" } ],"Offend": [ { "Speaker": "Child", "Subject": "Youth, Adult" } ],"Effect": "Begin negotiation with 1 enemy demon.  When used to gather info, gains 1 demon's info." },
		[ ]



		AddChildren(table, tr);
	});
}

function FillGearSkillTable()
{
	let table = document.getElementById("SkillsGearTable");
}


// Need to build separate skill filters for combat, talk (maybe), and gear (likely not)
function BuildSkillSearch ()
{
	// Name | Group | Element | HP/MP Cost | Potency | Effect
	let searchRow = DivRow ();

	let nameCols = BuildLabelAndValue (1, 1, "skill_search_Name", "Name", "input", "text");
	
	let elementCols = BuildLabelAndValue (1, 1, "skill_search_Element", "Element", "select");
	c_elements.forEach((element) => {
		if (element !== "Speech") {
			let option = CE("option");
			option.name = element;
			option.text = element;
			option.value = element;

			AddChildren(elementCols[1].firstChild, option);
		}
	});

	let noneOption = CE("option");
	noneOption.name = "";
	noneOption.text = "";
	noneOption.value = "";
	elementCols[1].firstChild.insertBefore(noneOption, elementCols[1].firstChild.firstChild);

	elementCols[1].firstChild.selected = elementCols[1].firstChild.firstChild;

	let costCols = BuildLabelAndValue (1, 1, "skill_search_Cost", "Cost", "input", "number");
	let hpMpSelect = CE ("select", "skill_search_HpMp");

	let hpOption = CE ("option");
	hpOption.text = "HP";
	hpOption.value = "HP";
	let mpOption = CE ("option");
	mpOption.text = "MP";
	mpOption.value = "MP";

	AddChildren (hpMpSelect, [ hpOption, mpOption ]);

	AddChildren (costCols[1], hpMpSelect);

	let costSelect = CE ("select", "skill_search_Comparison");
	[ "", "≥", ">", "=", "<", "≤" ].forEach ((operator) => {
		let option = CE ("option");
		option.name = operator;
		option.text = operator;
		option.value = operator;

		AddChildren (costSelect, option);
	});

	costCols[1].insertBefore (costSelect, costCols[1].firstChild);

	let potencyCols = BuildLabelAndValue (1, 1, "skill_search_Potency", "Potency", "input", "number");
	let effectCols = BuildLabelAndValue (1, 1, "skill_search_Effect", "Effect", "input", "text");

	Array.from(costCols[1].children).forEach ((elem) => {elem.style.width = "33%";});

	AddClassesMult([nameCols[0], elementCols[0], costCols[0], potencyCols[0], effectCols[0] ], label_styles);

	AddClassesMult([elementCols[1]], input_styles);
	AddClassesMult([elementCols[1].firstChild], "w10");

	AddChildren (searchRow, [ nameCols, elementCols, costCols, potencyCols, effectCols ]);

	AffectAnotherElement (nameCols[1].firstChild, null, () => { SortSkillTables ("Name"); });
	AffectAnotherElement (elementCols[1].firstChild, null, () => { SortSkillTables ("Element"); });

	costCols[1].childNodes.forEach ((child) => { AffectAnotherElement (child, null, () => { SortSkillTables ("Cost"); }); });

	AffectAnotherElement (potencyCols[1].firstChild, null, () => { SortSkillTables ("Potency"); });
	AffectAnotherElement (effectCols[1].firstChild, null, () => { SortSkillTables ("Effect"); });

	elementCols[1].firstChild.selectedIndex = 0;

	return searchRow;
}

function SortSkillTables (sortType)
{
	if (sortType != lastSkillSortType)
	{
		lastSkillSortType = sortType;
		skillSortDirection = 1;
	}
	else
	{
		skillSortDirection *= -1;
	}

	FillCombatSkillTable ();
}