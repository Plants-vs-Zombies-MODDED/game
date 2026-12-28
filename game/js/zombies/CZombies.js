export var CZombies = (function (b, a) {
	return (
		((a = function () {}).prototype = {
			name: "Zombies",
			HP: 270,
			Lvl: 1,
			NormalGif: 2,
			AlmanacGif: 9,
			CardGif: 0,
			StaticGif: 1,
			BookHandBack: "Day",
			AudioArr: [],
			CanSelect: 1,
			CanDisplay: 1,
			BookHandPosition: "50% 70%",
			AttackGif: 3,
			LostHeadGif: 4,
			LostHeadAttackGif: 5,
			HeadGif: 6,
			DieGif: 7,
			BoomDieGif: 8,
			width: 166,
			height: 144,
			beAttackedPointL: 82,
			beAttackedPointR: 156,
			BreakPoint: 90,
			SunNum: 50,
			coolTime: 0,
			Ornaments: 0,
			OrnHP: 0,
			OSpeed: 1.6,
			Speed: 1.6,
			FangXiang: "GoLeft",
			isGoingDie: 0,
			DeltaDirectionSpeed: {
				GoLeft: 1,
				GoRight: -1,
				GoUp: 0,
				GoDown: 0,
			},
			CSS_fliph: "",
			CSS_alpha: "",
			AKind: 0,
			beAttacked: 1,
			isAttacking: 0,
			Attack: 100,
			WalkDirection: 0,
			LivingArea: 1,
			Altitude: 1,
			FreeSetbodyTime: 0,
			FreeFreezeTime: 0,
			FreeSlowTime: 0,
			AudioArr: ["zombie_falling_1"],
			HeadPosition: [
				{
					x: 62,
					y: 16,
					width: 40,
					height: 40,
				},
				{
					x: 62,
					y: 16,
					width: 40,
					height: 40,
				},
			],
			Ifgc: 0,
			getButter(self, time = 400, img = null, wh = [1, 1], delta = [0, 0]) {
				if (!$Z[self.id] || self.HP < self.BreakPoint) {
					return;
				}
				if (img === null) {
					img = "images/Plants/KernelPult/butter.png";
				}
				var body = self._TMP_ELEBODY ? self._TMP_ELEBODY : self.EleBody;
				var bodyStyle = body.style;
				var oOpacity = bodyStyle.opacity;
				var canvas;
				var ctx;
				if (!self.FreeSetbodyTime) {
					canvas = NewEle(
						"Buttered_Zombie_" + Math.random(),
						"canvas",
						bodyStyle.cssText,
						{
							height: body.offsetHeight,
							width: body.offsetWidth,
						},
						self.Ele
					);
					ctx = canvas.getContext("2d");
					ctx.drawImage(self.EleBody, 0, 0, body.offsetWidth, body.offsetHeight);
					self._TMP_ELEBODY = self.EleBody;
					self.EleBody.style.opacity = 0;
					self.Speed = 0;
					self.EleBody = canvas;
					for (var i = 0; i < self._TMP_ELEBODY.attributes.length; i++) {
						var name = self._TMP_ELEBODY.attributes[i].nodeName;
						if (!/id|width|height|style/.test(name)) {
							self.EleBody.setAttribute(name, self._TMP_ELEBODY.attributes[i].nodeValue);
						}
					}
					oSym.addTask(1, function CheckSPC(last = null) {
						if (!$Z[self.id] || self.HP < self.BreakPoint) {
							if (self._FREESetBody_) {
								self._FREESetBody_();
							}
						} else if ($Z[self.id] && self.FreeSetbodyTime) {
							if (canvas.src) {
								self._TMP_ELEBODY.src = canvas.src;
								canvas.src = "";
							}
							if (last !== self._TMP_ELEBODY.src) {
								ctx.clearRect(0, 0, body.offsetWidth * 2, body.offsetHeight * 2);
								ctx.drawImage(self._TMP_ELEBODY, 0, 0, body.offsetWidth, body.offsetHeight);
								last = self._TMP_ELEBODY.src;
							}
							var position = self.HeadPosition.length > self.isAttacking ? self.HeadPosition[self.isAttacking] : self.HeadPosition[0];
							for (var i of self._Butter_Img_) {
								if (position.x !== Number.parseInt(i.style.left) || position.y !== Number.parseInt(i.style.top)) {
									i.style.left = position.x + delta[0] + "px";
									i.style.top = position.y + delta[1] + "px";
								}
							}
							oSym.addTask(1, CheckSPC, [last]);
						}
					});
					self._FREESetBody_ = function () {
						self.FreeSetbodyTime = 0;
						self.EleBody = self._TMP_ELEBODY;
						if (self.EleBody) {
							self.EleBody.style.opacity = oOpacity;
							for (var i = 0; i < canvas.attributes.length; i++) {
								var name = canvas.attributes[i].nodeName;
								if (!/id|width|height/.test(name)) {
									self.EleBody.setAttribute(name, canvas.attributes[i].nodeValue);
								}
							}
							canvas.src && (self.EleBody.src = canvas.src);
						}
						ClearChild(canvas);
						delete self._TMP_ELEBODY;
						for (var i = self._Butter_Img_.length - 1; i >= 0; i--) {
							ClearChild(self._Butter_Img_[i]);
						}
						delete self._Butter_Img_;
						if (!self.FreeFreezeTime) {
							self.Speed = self.FreeSlowTime ? self.OSpeed / 2 : self.OSpeed;
							self.isAttacking && self.JudgeAttack();
						}
						delete self._FREESetBody_;
					};
				} else {
					canvas = self.EleBody;
					ctx = canvas.getContext("2d");
				}
				if (!$("butter" + self.id + img)) {
					!self._Butter_Img_ && (self._Butter_Img_ = []);
					var position = self.HeadPosition.length > self.isAttacking ? self.HeadPosition[self.isAttacking] : self.HeadPosition[0];
					self._Butter_Img_.push(
						NewImg(
							"butter_" + self.id + img,
							img,
							(self.FangXiang === "GoRight" ? "transform:rotateY(180deg);" : "") +
								`position:absolute;left:${position.x + delta[0]}px;top:${position.y + delta[1]}px;width:${position.width * wh[0]}px;height:${
									position.height * wh[1]
								}px;`,
							self.Ele
						)
					);
				}
				oSym.addTask(
					time,
					(expectedFSBT) => {
						if ($Z[self.id] && self.FreeSetbodyTime === expectedFSBT && self._FREESetBody_) {
							self._FREESetBody_();
						}
					},
					[(self.FreeSetbodyTime = oSym.Now + time)]
				);
			},
			CanPass(d, c) {
				return c && c !== 2;
			},
			CanGrow(d, c, e) {
				return this.CanPass(c, oGd.$LF[c]) && e > oS.ArP.ArC[1];
			},
			ChkActs(h, f, j, e) {
				var d;
				var c;
				var g;
				!(h.FreeFreezeTime || h.FreeSetbodyTime)
					? (h.beAttacked && !h.isAttacking && h.JudgeAttack(),
						!h.isAttacking
							? (c = h.AttackedRX -= d = h.Speed) < -50
								? (j.splice(e, 1), h.DisappearDie(), (g = 0))
								: (c < 100 &&
										!h.PointZombie &&
										((h.PointZombie = 1),
										!oS.CardKind && (StopMusic(), PlaySound2("losemusic", false)),
										h.ChangeR({
											R: f,
											ar: [oS.R - 1],
											CustomTop: 400 - h.height + h.GetDY(),
										})),
									(h.ZX = h.AttackedLX -= d),
									(h.Ele.style.left = Math.floor((h.X -= d)) + "px"),
									(g = 1))
							: (g = 1))
					: (g = 1);
				return g;
			},
			ChkActs1(g, e, h, d) {
				var c;
				var f;
				!(g.FreeFreezeTime || g.FreeSetbodyTime)
					? (g.beAttacked && !g.isAttacking && g.JudgeAttack(),
						!g.isAttacking
							? (g.AttackedLX += c = g.Speed) > oS.W
								? (h.splice(d, 1), g.DisappearDie(), (f = 0))
								: ((g.ZX = g.AttackedRX += c), (g.Ele.style.left = Math.ceil((g.X += c)) + "px"), (f = 1))
							: (f = 1))
					: (f = 1);
				return f;
			},
			GetDX() {
				return -110;
			},
			GetDY() {
				return -10;
			},
			GetDTop: 0,
			ChangeR(e) {
				var h = e.R;
				var g = e.ar || [];
				var j = e.CustomTop;
				var d = this;
				var q = h - 1;
				var l;
				var k = d.id;
				var m = -1;
				var f = d.Ele;
				var n = d.EleBody;
				var i = oGd.$LF;
				var c;
				!g.length && (d.CanPass(q, i[q]) && (g[++m] = q), d.CanPass((q += 2), i[q]) && (g[++m] = q));
				g.length
					? ((l = !d.WalkDirection ? -5 : 5),
						(d.ZX += l),
						(d.AttackedLX += l),
						(d.AttackedRX += l),
						(d.X += l),
						(q = g[Math.floor(Math.random() * g.length)]),
						SetStyle(f, {
							left: d.X + "px",
							top: (d.pixelTop = j === undefined ? GetY(q) - d.height + d.GetDY() : j) + "px",
							zIndex: (d.zIndex = 3 * q + 1),
						}),
						d.isAttacking && (n.src = d.PicArr[d.NormalGif]),
						oZ.moveTo(k, h, q))
					: (n.src = d.PicArr[d.NormalGif]);
				d.isAttacking = 0;
			},
			getShadow(c) {
				return "left:" + (c.beAttackedPointL - 10) + "px;top:" + (c.height - 22) + "px";
			},
			Init(g, i, e, d) {
				var c = 0;
				var h = this;
				var f = [];
				i.AttackedRX = (i.X = (i.ZX = i.AttackedLX = g) - i.beAttackedPointL) + i.beAttackedPointR;
				while (--d) {
					i.CanPass(d, e[d]) && (f[c++] = d);
				}
				i.ArR = f;
				i.ArHTML = [
					'<div id="',
					'" style="position:absolute;display:',
					";left:",
					"px;top:",
					"px;z-index:",
					'"><img src="' + ShadowPNG + '" style="' + i.getShadow(i) + '"><img style="position:absolute;clip:rect(0,auto,',
					",0);top:",
					'px" src="',
					'"></div>',
				];
			},
			getHTML(d, g, i, h, f, k, j, c) {
				var e = this.ArHTML;
				return e[0] + d + e[1] + f + e[2] + g + e[3] + i + e[4] + h + e[5] + k + e[6] + j + e[7] + c + e[8];
			},
			prepareBirth(f) {
				var h = this;
				var e = h.ArR;
				var d = e[Math.floor(Math.random() * e.length)];
				var g = GetY(d) + h.GetDY();
				var c = g - h.height;
				var j = 3 * d + 1;
				var i = (h.id = "Z_" + Math.random());
				h.R = d;
				h.pixelTop = c;
				h.zIndex = j;
				(h.delayT = f) && (h.FreeSetbodyTime = oSym.Now);
				return h.getHTML(i, h.X, c, j, "none", "auto", h.GetDTop, h.PicArr[h.NormalGif]);
			},
			CustomBirth(i, c, d, m) {
				var g = this;
				var f = GetY(i) + g.GetDY();
				var h = f - g.height;
				var k = 3 * i + 1;
				var e = (g.id = "Z_" + Math.random());
				var l = g.beAttackedPointL;
				var j = g.beAttackedPointR;
				g.AttackedRX = (g.X = (g.ZX = g.AttackedLX = GetX(c) - (j - l) * 0.5) - l) + j;
				g.R = i;
				g.pixelTop = h;
				g.zIndex = k;
				(g.delayT = d) && (g.FreeSetbodyTime = oSym.Now);
				return g.getHTML(e, g.X, h, k, "none", m || 0, g.GetDTop, g.PicArr[g.NormalGif]);
			},
			BirthCallBack(f) {
				var e = f.delayT;
				var d = f.id;
				var c = (f.Ele = $(d));
				f.EleShadow = c.firstChild;
				f.EleBody = c.childNodes[1];
				e
					? oSym.addTask(
							e,
							(h, g) => {
								var i = $Z[h];
								i && ((i.FreeSetbodyTime = 0), SetBlock(g));
							},
							[d, c]
						)
					: SetBlock(c);
			},
			Birth() {
				var c = this;
				$Z[c.id] = c;
				oZ.add(c);
				c.BirthCallBack(c);
			},
			SequentialDeath(daDamage, deathFunction) {
				let damage = daDamage ?? 1800;

				if (this.OrnHP > 0) {
					if (this.OrnHP >= damage) {
						this.OrnHP -= damage;
						damage = 0;
					} else {
						damage -= this.OrnHP;
						this.OrnHP = 0;
					}
				}

				if (damage > 0) {
					this.HP -= damage;
				}

				if (this.HP <= 0) {
					deathFunction();
				}
			},
			getCrushed(c) {
				return true;
			},
			getRaven(chompingPlant, chompedZombie) {
				let chompDamage = 1800;
				let startChewing = 1;

				if (chompedZombie.EName === "oGargantuar") {
					chompDamage = 40;
					startChewing = 0;
				}

				return (this.SequentialDeath(chompDamage, () => this.DisappearDie()), startChewing);
			},
			getExplosion(explosionDamage) {
				this.SequentialDeath(explosionDamage, () => this.ExplosionDie());
				//  this.ExplosionDie();
			},
			getThump(thumpDamage) {
				this.SequentialDeath(thumpDamage, () => this.DisappearDie());
			},
			PlayNormalballAudio() {
				PlaySound2("splat" + Math.floor(1 + Math.random() * 3));
			},
			PlayFireballAudio() {
				PlaySound2(["ignite", "ignite2"][Math.floor(Math.random() * 2)]);
			},
			PlaySlowballAudio() {
				PlaySound2("frozen");
			},
			getFireball(h, e, g) {
				h.FreeSlowTime = 0;
				h.Attack = 100;
				h.FreeFreezeTime || h.FreeSetbodyTime ? (h.PlayNormalballAudio(), (h.Speed = h.OSpeed)) : h.PlayFireballAudio();
				var f = h.AttackedLX;
				var j = h.AttackedRX;
				var c = !g ? oZ.getArZ(f, f + 40, h.R) : oZ.getArZ(j - 40, j, h.R);
				var d = c.length;
				while (d--) {
					c[d].getSputtering();
				}
			},
			getSputtering(c) {
				this.getHit2(this, c || 13, 0);
			},
			getSlow(h, f, g) {
				var d = oSym.Now + g;
				var e = h.FreeSlowTime;
				var c = 0;
				switch (true) {
					case !e:
						!(h.FreeFreezeTime || h.FreeSetbodyTime) && (h.Speed = 0.5 * h.OSpeed);
						h.Attack = 50;
						h.PlaySlowballAudio();
						h.FreeSlowTime = d;
						c = 1;
						break;
					case e < d:
						h.FreeSlowTime = d;
						h.PlayNormalballAudio();
						c = 1;
				}
				c &&
					oSym.addTask(
						g,
						(j, i) => {
							var k = $Z[j];
							k && k.FreeSlowTime === i && ((k.FreeSlowTime = 0), (k.Attack = 100), k.Speed && (k.Speed = k.OSpeed));
						},
						[f, d]
					);
			},
			getFreeze(d, c) {
				d.beAttacked && d.getHit0(d, 20, 0);
				d.Speed = 0;
				oSym.addTask(
					400,
					(g, f, e) => {
						ClearChild(e);
						var h = $Z[g];
						h &&
							h.FreeFreezeTime === f &&
							((h.FreeFreezeTime = 0),
							(h.Attack = 50),
							!h.FreeSetbodyTime && ((h.Speed = 0.5 * h.OSpeed), h.isAttacking && h.JudgeAttack()),
							oSym.addTask(
								1500,
								(j, i) => {
									var k = $Z[j];
									k && k.FreeSlowTime === i && ((k.FreeSlowTime = 0), (k.Attack = 100), !k.FreeSetbodyTime && (k.Speed = k.OSpeed));
								},
								[g, (h.FreeSlowTime = oSym.Now + 1500)]
							));
					},
					[c, (d.FreeFreezeTime = oSym.Now + 400), NewImg("icetrap_" + Math.random(), "images/Plants/IceShroom/icetrap.gif", d.getShadow(d), d.Ele)]
				);
			},
			NormalDie() {
				var c = this;
				PlaySound2("zombie_falling_1");
				c.EleBody.src = c.PicArr[c.DieGif];
				oSym.addTask(250, ClearChild, [c.Ele]);
				c.HP = 0;
				delete $Z[c.id];
				c.PZ && oP.MonPrgs();
			},
			ExplosionDie() {
				var c = this;
				c.EleBody.src = c.PicArr[c.BoomDieGif];
				oSym.addTask(300, ClearChild, [c.Ele]);
				c.HP = 0;
				delete $Z[c.id];
				c.PZ && oP.MonPrgs();
			},
			Die() {
				// todo: coins drop
				ClearChild(this.Ele);
				this.HP = 0;
				delete $Z[this.id];
				this.PZ && oP.MonPrgs();
			},
			DisappearDie() {
				this.Die();
			},
			CrushDie() {
				var c = this;
				c.GoingDieHead(c.id, c.PicArr, c);
				this.Die();
			},
			GoingDieHead(e, c, d) {
				oSym.addTask(200, ClearChild, [
					NewImg(0, c[d.HeadGif], "left:" + d.AttackedLX + "px;top:" + (d.pixelTop - 20) + "px;z-index:" + d.zIndex, EDPZ),
				]);
			},
			GoingDie(d) {
				var c = this;
				var e = c.id;
				c.EleBody.src = d;
				c.GoingDieHead(e, c.PicArr, c);
				c.beAttacked = 0;
				c.FreeFreezeTime = c.FreeSetbodyTime = c.FreeSlowTime = 0;
				c.AutoReduceHP(e);
			},
			AutoReduceHP(c) {
				oSym.addTask(
					100,
					(e) => {
						var d = $Z[e];
						d && ((d.HP -= 60) < 1 ? d.NormalDie() : d.AutoReduceHP(e));
					},
					[c]
				);
			},
			JudgeAttack() {
				var g = this;
				var d = g.ZX;
				var e = g.R + "_";
				var f = GetC(d);
				var h = oGd.$;
				var c;
				(c = g.JudgeLR(g, e, f, d, h) || g.JudgeSR(g, e, f, d, h))
					? (!g.isAttacking && ((g.isAttacking = 1), (g.EleBody.src = g.PicArr[g.AttackGif])), g.NormalAttack(c[0], c[1]))
					: g.isAttacking && ((g.isAttacking = 0), (g.EleBody.src = g.PicArr[g.NormalGif]));
			},
			JudgeLR(f, d, e, c, g) {
				return e > 10 || e < 1
					? false
					: (function () {
							d += --e + "_";
							var h = 3;
							var i;
							while (h--) {
								if ((i = g[d + h]) && i.canEat) {
									return i.AttackedRX >= c && i.AttackedLX <= c ? [f.id, i.id] : false;
								}
							}
						})();
			},
			JudgeSR(f, d, e, c, g) {
				return e > 9
					? false
					: (function () {
							d += e + "_";
							var h = 3;
							var i;
							while (h--) {
								if ((i = g[d + h]) && i.canEat) {
									return i.AttackedRX >= c && i.AttackedLX <= c ? [f.id, i.id] : false;
								}
							}
						})();
			},
			JudgeAttackH1() {
				var e = this;
				var d = oZ.getZ0(e.ZX, e.R);
				var c = e.id;
				d && d.beAttacked && d.AttackedLX < 900 && d.Altitude === 1 && (e.AttackZombie(d.id), !d.isAttacking && d.AttackZombie(c));
			},
			JudgeAttackH() {
				var e = this;
				var d = oZ.getZ0(e.ZX, e.R);
				var f = e.id;
				var c;
				d && d.beAttacked && d.AttackedLX < oS.W && d.Altitude === 1
					? !e.isAttacking
						? ((e.isAttacking = 1),
							(e.EleBody.src = e.PicArr[e.AttackGif]),
							e.AttackZombie(f, (c = d.id)),
							!d.isAttacking && d.AttackZombie2(d, c, f))
						: e.AttackZombie(f, d.id, 1)
					: e.isAttacking && ((e.isAttacking = 0), (e.EleBody.src = e.PicArr[e.NormalGif]));
			},
			AttackZombie(d, c) {
				oSym.addTask(
					10,
					(f, e) => {
						var h = $Z[f];
						var g;
						h && h.beAttacked && !h.FreeFreezeTime && !h.FreeSetbodyTime && ((g = $Z[e]) && g.getHit0(g, 10, 0), h.JudgeAttackH());
					},
					[d, c]
				);
			},
			AttackZombie2(e, d, c) {
				e.isAttacking = 1;
				e.EleBody.src = e.PicArr[e.AttackGif];
				oSym.addTask(
					10,
					function callee(g, f) {
						var i = $Z[g];
						var h;
						i &&
							i.beAttacked &&
							!i.FreeFreezeTime &&
							!i.FreeSetbodyTime &&
							((h = $Z[f])
								? (h.getHit0(h, 10, 0), oSym.addTask(10, callee, [g, f]))
								: ((i.isAttacking = 0), (i.EleBody.src = i.PicArr[i.NormalGif])));
					},
					[d, c]
				);
			},
			NormalAttack(d, c) {
				PlaySound2(["chomp", "chomp2", "chompsoft"][Math.floor(Math.random() * 2)]);
				console.log("chomp");
				oSym.addTask(
					100,
					(f, e) => {
						var h = $Z[f];
						var g;
						h && h.beAttacked && !h.FreeFreezeTime && !h.FreeSetbodyTime && ((g = $P[e]) && g.getHurt(h, h.AKind, h.Attack), h.JudgeAttack());
					},
					[d, c]
				);
			},
			PZ: 1,
			ExchangeLR(f, d) {
				var e = f.width;
				var h = f.beAttackedPointL;
				var c = f.beAttackedPointR;
				var g = f.Ele;
				g.style.left = (f.X = f.AttackedLX - (f.beAttackedPointL = e - c)) + "px";
				f.beAttackedPointR = e - h;
				f.EleShadow.style.cssText = f.getShadow(f);
				f.ExchangeLR2(f, f.EleBody, d);
			},
			ExchangeLR2: $User.Browser.IE
				? function (e, c, d) {
						c.style.filter = e.CSS_alpha + (e.CSS_fliph = d ? " fliph" : "");
					}
				: function (e, c, d) {
						c.className = d ? "fliph" : "";
					},
			bedevil(c) {
				c.ExchangeLR(c, 1);
				c.JudgeAttack = c.JudgeAttackH;
				c.PZ = 0;
				c.WalkDirection = 1;
				c.ZX = c.AttackedRX;
				c.ChkActs = c.ChkActs1;
				oP.MonPrgs();
			},
			SetAlpha: $User.Browser.IE
				? function (f, d, e, c) {
						d.style.filter = (f.CSS_alpha = "alpha(opacity=" + e + ")") + f.CSS_fliph;
					}
				: function (f, d, e, c) {
						const currentFilter = d.style.filter || "";
						const withoutBrightness = currentFilter.replace(/brightness\([^)]+\)\s*/g, "").trim();
						if (c === 1) {
							d.style.filter = `${withoutBrightness} brightness(1)`.trim();
						} else {
							const newBrightness = c / 0.75 + 0.65;
							d.style.filter = `${withoutBrightness} brightness(${newBrightness})`.trim();
						}
					},
		}),
		a
	);
})();
