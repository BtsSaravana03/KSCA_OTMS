using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace OTMS.Interface
{

    public class CoachPlayerMappingModel
    {
        public int CoachId { get; set; }
        public string UID { get; set; }
        public int PlayerId { get; set; }
        public int Active { get; set; }
    }

    public class VideoTagUpdateModel
    {
        public int VideoId { get; set; }
        public string Batter { get; set; }
        public string Bowler { get; set; }
        public string BatType { get; set; }
        public string CreaseMoment { get; set; }
        public string ShotConnection { get; set; }
        public string Stroke { get; set; }
        public string Speed { get; set; }
        public string Length { get; set; }
        public string Line { get; set; }
        public string Beehive { get; set; }
        public string Name { get; set; }
        public string View { get; set; }
        public string Category { get; set; }
    }

    public class CommentModel
    {
        public int Id { get; set; }
        public string Type { get; set; }          // "text" or "audio"
        public string Content { get; set; }        // can be null
        public decimal Duration { get; set; }     // for audio
        public string FrameId { get; set; }
        public string CommentFor { get; set; }
    }

    public class SaveCommentsRequest
    {
        public int VideoId { get; set; }
        public List<CommentModel> Comments { get; set; }
    }

    public class FrameUploadModel
    {
        public int Index { get; set; }
        public int FrameId { get; set; }
        public int VideoId { get; set; }
        public string FrameTime { get; set; }
        public string FrameBase64 { get; set; }
    }

    public class ShareVideoRequest
    {
        public int VideoId { get; set; }
        public int Shared_To { get; set; }
        public int IsCoach { get; set; }
        public int IsPlayer { get; set; }
    }

}