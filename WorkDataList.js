// このファイルは、作品カードのデータをリストとして保存するファイルです。

class WorkData
{
	constructor
		(
			Thumbnail,		//? 画像
			Title,				//? 作品名
			Genre,				//? ジャンル
			Description,	//? 説明文
			TechNotes,		//? 工夫した点や注目してほしい点など
			Tools,				//? 使用ツール
			Period,				//? 製作期間
			TeamSize,		//? 制作人数
			Part,					//? 担当箇所
		)
		//! 初期化
		{
			this.Thumbnail = Thumbnail;
			this.Title = Title;
			this.Genre = Genre;
			this.Description = Description;
			this.TechNotes = TechNotes;
			this.Tools = Tools;
			this.Period = Period;
			this.TeamSize = TeamSize;
			this.Part = Part;
		}
}

//? コピペ用
// #region 作品１
//new WorkData
//		(
//			{
//				Thumbnail: "",	//? 画像
//				Title: "",				//? 作品名
//				Genre: "",			//? ジャンル
//				Description: "",	//? 説明文
//				TechNotes: "",	//? 工夫した点や注目してほしい点など
//				Tools: [""],			//? 使用ツール
//				Period: "",			//? 製作期間
//				TeamSize: "",		//? 制作人数
//				Part: "",				//? 担当箇所
//			}
//		),
// #endregion 作品１

// #region 作品集（ゲーム）
const array_WorkDataList = 
	[
		// #region 作品１
		new WorkData
			(
				{
					Thumbnail: "",	//? 画像
					Title: "",				//? 作品名
					Genre: "",			//? ジャンル
					Description: "",	//? 説明文
					TechNotes: "",	//? 工夫した点や注目してほしい点など
					Tools: [""],			//? 使用ツール
					Period: "",			//? 製作期間
					TeamSize: "",		//? 制作人数
					Part: "",				//? 担当箇所
				}
			),
		// #endregion 作品１
	];
// #endregion 作品集（ゲーム）


// #region 作品集（モデル）
const array_WorkDataList_Model =
	[
		// #region 作品１
		new WorkData
				(
					{
						Thumbnail: "",	//? 画像
						Title: "",				//? 作品名
						Genre: "",			//? ジャンル
						Description: "",	//? 説明文
						TechNotes: "",	//? 工夫した点や注目してほしい点など
						Tools: [""],			//? 使用ツール
						Period: "",			//? 製作期間
						TeamSize: "",		//? 制作人数
						Part: "",				//? 担当箇所
					}
				),
		// #endregion 作品１
	]
// #endregion 作品集（モデル）