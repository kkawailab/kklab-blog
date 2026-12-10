-- 1 行 = 1 件のいいね。同じ読者（voter）が同じ記事（slug）に付けられるのは 1 件だけ。
-- voter はブラウザーが作るランダムな ID で、個人を特定する情報は保存しない。
CREATE TABLE likes (
	slug TEXT NOT NULL,
	voter TEXT NOT NULL,
	created_at INTEGER NOT NULL,
	PRIMARY KEY (slug, voter)
) WITHOUT ROWID;
