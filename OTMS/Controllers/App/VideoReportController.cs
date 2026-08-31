using Microsoft.AspNetCore.Http;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using System.Web;
using System.Web.Mvc;

namespace OTMS.Controllers.App
{
    [RoutePrefix("app/api/videoreport")]
    public class VideoReportController : Controller
    {
        private readonly MasterDAL otms = new MasterDAL("OTMSApp");

        private readonly string audioUploadUrl = ConfigurationManager.AppSettings["AudioUploadUrl"];
        private static readonly string applicationKeyId = "00042dceeca9cbf000000001b";
        private static readonly string applicationKey = "K000NXH9wn/j/GaWHre++RbkHwdJZ48";
        private static readonly string bucketId = "3442fd2c8ede3c0a899c0b1f";

        public class VideoTagUpdateModel
        {
            public int VideoId { get; set; }
            public string BatType { get; set; }
            public string CreaseMoment { get; set; }
            public string ShotConnection { get; set; }
            public string Stroke { get; set; }
            public string Speed { get; set; }
            public string Length { get; set; }
            public string Line { get; set; }
            public string Deviation { get; set; } = null;
            public string Beehive { get; set; }
            public string Name { get; set; } = null;
            public string View { get; set; } = null;
            public string Category { get; set; } = null;
            public string type { get; set; }
        }

        public class CommentModel
        {
            public string Type { get; set; }          // "text" or "audio"
            public string Content { get; set; }        // can be null
            public decimal Duration { get; set; }     // for audio
        }

        public class SaveCommentsRequest
        {
            public int VideoId { get; set; }
            public string FrameId { get; set; }
            public int UserId { get; set; }
            public string CommentFor { get; set; }
            public List<CommentModel> Comments { get; set; }
        }

        public class Framemodal 
        { 
            public int VideoId { get; set; }
            public string Content { get; set; }
            public string Frametime { get; set; }
        }

        public class EditFrameModal
        {
            public int VideoId { get; set; }
            public int FrameId { get; set; }
            public string Content { get; set; }
            public string Fileurl { get; set; }
        }

        public class SessionModal 
        {
            public int UserId { get; set; }
            public string SessionName { get; set; }
            public string PlayerIds { get; set; }
            public string Sessiondate { get; set; }
            public string Sessiontime { get; set; }
        }

        public class DeleteCommentModal
        {
            public string Type { get; set; }
            public int CommentId { get; set; }
            public string FileUrl { get; set; }
        }

        [HttpGet]
        [Route("getcoachplayers/{userid}")]
        public JsonResult GetCoachPlayerMapping(string userid)
        {
            try
            {
                if (string.IsNullOrEmpty(userid))
                    return Json(ApiResponse.Fail("UserId not found"), JsonRequestBehavior.AllowGet);

                // Create a response object to hold named tables
                var responseData = new Dictionary<string, object>();

                string query1 = @"SELECT *, dbo.fn_GetPlayerName(PlayerId) AS PlayerName FROM CoachPlayerMapping WHERE CoachId = " + userid + " AND Active = 1";
                DataTable dtCoachPlayer = otms.GetDataTable(query1);
                // Convert DataTable to list of dictionaries
                var coachPlayers = dtCoachPlayer.AsEnumerable().Select(row => dtCoachPlayer.Columns
                    .Cast<DataColumn>()
                    .ToDictionary(col => col.ColumnName, col => row[col])
                ).ToList();

                responseData.Add("CoachPlayerMapping", coachPlayers);

                //2. CoachSessionGroups
                string query2 = @"SELECT * FROM CoachSessionGroups WHERE CoachId = " + userid;

                DataTable dtGroups = otms.GetDataTable(query2);

                // Convert and format date/time properly
                var sessionGroups = dtGroups.AsEnumerable().Select(row =>
                {
                    var dict = dtGroups.Columns
                        .Cast<DataColumn>()
                        .ToDictionary(col => col.ColumnName, col => row[col]);

                    // 🔸 Convert Date and Time columns (if exist)
                    if (dtGroups.Columns.Contains("Sessiondate") && row["Sessiondate"] != DBNull.Value)
                    {
                        dict["Sessiondate"] = Convert.ToDateTime(row["Sessiondate"]).ToString("yyyy-MM-dd");
                    }

                    if (dtGroups.Columns.Contains("SessionTime") && row["SessionTime"] != DBNull.Value)
                    {
                        dict["SessionTime"] = TimeSpan.Parse(row["SessionTime"].ToString()).ToString(@"hh\:mm");
                    }

                    return dict;
                }).ToList();

                responseData.Add("CoachSessionGroups", sessionGroups);

                // ✅ Return clean JSON
                return Json(ApiResponse.Ok(responseData), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error: " + ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        [HttpGet]
        [Route("tagsfileds")]
        public JsonResult GetTagsFieldsMaster()
        {
            try
            {
                var responseData = new Dictionary<string, object>();

                //Table 1: ShotConnection
                string queryShot = "SELECT * FROM ShotConnection";
                DataTable dtShot = otms.GetDataTable(queryShot);
                var shotConnection = dtShot.AsEnumerable().Select(row =>
                    dtShot.Columns.Cast<DataColumn>().ToDictionary(col => col.ColumnName, col => row[col])
                ).ToList();
                responseData.Add("ShotConnection", shotConnection);

                //Table 2: CreaseMovement
                string queryCrease = "SELECT * FROM CreaseMovement";
                DataTable dtCrease = otms.GetDataTable(queryCrease);
                var creaseMovement = dtCrease.AsEnumerable().Select(row =>
                    dtCrease.Columns.Cast<DataColumn>().ToDictionary(col => col.ColumnName, col => row[col])
                ).ToList();
                responseData.Add("CreaseMovement", creaseMovement);

                //Table 3: Stroke
                string queryStroke = "SELECT * FROM Stroke";
                DataTable dtStroke = otms.GetDataTable(queryStroke);
                var stroke = dtStroke.AsEnumerable().Select(row =>
                    dtStroke.Columns.Cast<DataColumn>().ToDictionary(col => col.ColumnName, col => row[col])
                ).ToList();
                responseData.Add("Stroke", stroke);

                //Return JSON with named tables
                return Json(ApiResponse.Ok(responseData), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error: " + ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        [HttpGet]
        [Route("getcomments/{videoid}")]
        public JsonResult GetComments(string videoid)
        {
            try
            {
                var responseData = new Dictionary<string, object>();

                //Table 1: ShotConnection
                //string queryShot = "select tc.*,t.UserName from TextComments tc left join TBl_User t on t.USERID = tc.UserId";
                string queryShot = "select tc.*,cast(CreatedAt as Varchar) as [Datetime],t.UserName from TextComments tc left join TBl_User t on t.USERID = tc.UserId where tc.videoId = " + videoid + "";
                DataTable dtShot = otms.GetDataTable(queryShot);
                var shotConnection = dtShot.AsEnumerable().Select(row =>
                    dtShot.Columns.Cast<DataColumn>().ToDictionary(col => col.ColumnName, col => row[col])
                ).ToList();
                responseData.Add("TextComments", shotConnection);

                //Table 2: CreaseMovement
                //string queryCrease = "select ac.*,t.UserName from AudioComments ac left join TBl_User t on t.USERID = ac.UserId";
                string queryCrease = "select ac.*,cast(CreatedAt as Varchar) as [Datetime],t.UserName from AudioComments ac left join TBl_User t on t.USERID = ac.UserId where ac.videoId = " + videoid + "";
                DataTable dtCrease = otms.GetDataTable(queryCrease);
                var creaseMovement = dtCrease.AsEnumerable().Select(row =>
                    dtCrease.Columns.Cast<DataColumn>().ToDictionary(col => col.ColumnName, col => row[col])
                ).ToList();
                responseData.Add("AudioComments", creaseMovement);

                return Json(ApiResponse.Ok(responseData), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error: " + ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        [HttpGet]
        [Route("getfullcommments")]
        public JsonResult GetFullComments()
        {
            try
            {
                // 🔹 Fetch all text comments
                string textQuery = @"SELECT tc.*,cast(CreatedAt as Varchar) as [Datetime],t.UserName FROM TextComments tc LEFT JOIN TBl_User t ON t.USERID = tc.UserId";
                DataTable textDt = otms.GetDataTable(textQuery);

                // 🔹 Fetch all audio comments
                string audioQuery = @"SELECT ac.*,cast(CreatedAt as Varchar) as [Datetime],t.UserName FROM AudioComments ac LEFT JOIN TBl_User t ON t.USERID = ac.UserId";
                DataTable audioDt = otms.GetDataTable(audioQuery);

                // 🔹 Group text comments by VideoId
                var textGroups = textDt.AsEnumerable()
                    .GroupBy(row => row.Field<int>("VideoId"))
                    .Select(g => new
                    {
                        VideoId = g.Key,
                        Comments = g.Select(row => new
                        {
                            CommentId = row["TextCommentId"],
                            CommentText = row["CommentText"],
                            UserId = row["UserId"],
                            UserName = row["UserName"],
                            CreatedOn = row["CreatedAt"]
                        }).ToList()
                    }).ToList();

                // 🔹 Group audio comments by VideoId
                var audioGroups = audioDt.AsEnumerable()
                    .GroupBy(row => row.Field<int>("VideoId"))
                    .Select(g => new
                    {
                        VideoId = g.Key,
                        Comments = g.Select(row => new
                        {
                            CommentId = row["AudioCommentId"],
                            AudioUrl = row["AudioUrl"],
                            UserId = row["UserId"],
                            UserName = row["UserName"],
                            CreatedOn = row["CreatedAt"]
                        }).ToList()
                    }).ToList();

                // 🔹 Combine both
                var jsonResult = new
                {
                    TextComments = textGroups,
                    AudioComments = audioGroups
                };

                return Json(ApiResponse.Ok(jsonResult), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error retrieving comments: " + ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        [HttpGet]
        [Route("getvideoframes/{videoid}")]
        public JsonResult GetVideoFrames(string videoid)
        {
            try
            {
                var responseData = new Dictionary<string, object>();
                // 🔹 Fetch all text comments
                string textQuery = @"select *,cast(CreatedAt as Varchar) as [Datetime] from VideoFrames where videoId = " + videoid + "";
                DataTable textDt = otms.GetDataTable(textQuery);

                var shotConnection = textDt.AsEnumerable().Select(row =>
                    textDt.Columns.Cast<DataColumn>().ToDictionary(col => col.ColumnName, col => row[col])
                ).ToList();
                responseData.Add("VideoFrames", shotConnection);

                return Json(ApiResponse.Ok(responseData), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error retrieving frames: " + ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        [HttpGet]
        [Route("getuploadedvideos/{userid}")]
        public JsonResult GetUploadedVideos(string userid)
        {
            try
            {
                if (string.IsNullOrEmpty(userid))
                    return Json(ApiResponse.Fail("UserId not found"), JsonRequestBehavior.AllowGet);

                //string query = @"SELECT V.*, dbo.fn_GetPlayerName(V.PlayerId) AS PlayerName,TM.* FROM VideoUploads V LEFT JOIN TagMaster TM ON TM.VideoId = V.Id WHERE V.UploadedBy = " + userid;
                string query = "[SP_GetUploadedVideos_coach] @userid = " + userid + " ,@GroupID = 0,@PlayerId = 0 ";
                DataTable dt = otms.GetDataTable(query);
                //Convert DataTable to list of dictionaries with proper formatting
                var uploadedVideos = dt.AsEnumerable().Select(row =>
                {
                    var dict = dt.Columns.Cast<DataColumn>()
                        .ToDictionary(col => col.ColumnName, col => row[col]);

                    // 🔹 Format UploadedDate if present
                    if (dt.Columns.Contains("UploadedDate") && row["UploadedDate"] != DBNull.Value)
                    {
                        dict["UploadedDate"] = Convert
                            .ToDateTime(row["UploadedDate"])
                            .ToString("yyyy-MM-dd HH:mm:ss"); // example: 2025-11-07 13:45:00
                    }
                    return dict;
                }).ToList();

                //Wrap in named key for clarity
                var responseData = new Dictionary<string, object>
                {
                    { "UploadedVideos", uploadedVideos }
                };

                return Json(ApiResponse.Ok(responseData), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error: " + ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        [HttpPost]
        [Route("updatevideotags")]
        public ActionResult UpdateVideoTags([System.Web.Http.FromBody] VideoTagUpdateModel model)
        {
            try
            {
                if (model == null)
                {
                    return Json(ApiResponse.Fail("Invalid data received."));
                }
                bool res = false;
                string query = string.Empty;
             
                if (model.type == "videos")
                {
                    query = $"UPDATE VideoUploads SET Name = '{model.Name}',[View] = '{model.View}',Category = '{model.Category}' WHERE ID = '{model.VideoId}'";
                    res = otms.ExecuteQuery(query);
                }
                else if (model.type == "tags")
                {
                    if (otms.GetSingleValue("select count(*) from TagMaster WHERE VideoId = '" + model.VideoId + "'") == "0")
                    {
                        query = $"INSERT INTO TagMaster (VideoId, BatType, CreaseMoment, Stroke, ShotConnection, Speed, Length, Line, Beehive)" +
                            $" VALUES('{model.VideoId}','{model.BatType ?? ""}','{model.CreaseMoment ?? ""}','{model.Stroke ?? ""}','{model.ShotConnection ?? ""}','{model.Speed ?? ""}','{model.Length ?? ""}','{model.Line ?? ""}','{model.Beehive ?? ""}')";
                        query = query.Replace("''", "NULL");
                    }
                    else
                    {
                        query = $"UPDATE TagMaster SET BatType = '{model.BatType}',CreaseMoment = '{model.CreaseMoment}',Stroke = '{model.Stroke}',ShotConnection = '{model.ShotConnection}'," +
                        $"Speed = '{model.Speed}', [Length] = '{model.Length}',Line = '{model.Line}',Beehive = '{model.Beehive}' WHERE VideoId = '{model.VideoId}'";
                    }
                    res = otms.ExecuteQuery(query);
                }
                if (res)
                {
                    return Json(ApiResponse.Ok(true));
                }
                else
                {
                    return Json(ApiResponse.Fail("Error while updating data."));
                }
            }
            catch (Exception ex)
            {
                // Optional: log exception here
                return Json(ApiResponse.Fail("An error occurred: " + ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        [HttpPost]
        [Route("createsession")]
        public JsonResult CreateSessionGroup([System.Web.Http.FromBody] SessionModal model)
        {
            Userlogin userlogin = new Userlogin();
            string UserId = userlogin.GetUserID().ToString();
            try
            {
                string insertQuery = string.Format(@"INSERT INTO CoachSessionGroups (GroupName, CoachId,GroupPlayers,Sessiondate,SessionTime) VALUES ('{0}', {1}, '{2}','{3}','{4}')"
                                     , model.SessionName, model.UserId, model.PlayerIds, model.Sessiondate, model.Sessiontime);

                otms.ExecuteQuery(insertQuery);
                return Json(new { success = true });
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }

        [HttpPost]
        [Route("SaveComments")]
        public async Task<JsonResult> SaveComments([System.Web.Http.FromBody] SaveCommentsRequest request)
        {
            if (request == null || request.Comments == null || request.Comments.Count == 0)
                return Json(ApiResponse.Fail("No comments received."), JsonRequestBehavior.AllowGet);

            try
            {
                foreach (var comment in request.Comments)
                {
                    if (comment.Type == "text")
                    {
                        await InsertTextCommentAsync(request.VideoId, request.FrameId, comment.Content, request.UserId, request.CommentFor);
                    }
                    else if (comment.Type == "audio" && !string.IsNullOrEmpty(comment.Content))
                    {
                        //string audioUrl = await UploadToB2Async(comment.Content, "audio", System.Web.HttpContext.Current.Request);
                        string audioUrl = UploadAudioAsync(comment.Content, System.Web.HttpContext.Current.Request);
                        if (audioUrl == "")
                        {
                            return Json(ApiResponse.Fail("Audio Url is Empty."), JsonRequestBehavior.AllowGet);
                        }
                        await InsertAudioCommentAsync(request.VideoId, request.FrameId, audioUrl, comment.Duration, request.UserId, request.CommentFor);
                    }
                }

                return Json(ApiResponse.Ok("Comment saved successfully."), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error saving comments: " + ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        private Task<bool> InsertTextCommentAsync(int videoId, string frameId, string text,int UserId, string commentfor)
        {
            if (frameId == null || frameId == "")
            {
                frameId = "NULL";
            }
            text = text.Replace("'", "''");

            string insertQuery = "INSERT INTO TextComments (VideoId, FrameId, UserId, CommentText, CreatedAt,commentfor) " +
                                 "VALUES (" + videoId + ", " + (frameId) + ", " + UserId + ", '" + text + "', GETDATE(),'" + commentfor + "')";

            bool result = otms.ExecuteQuery(insertQuery);
            if (!result)
            {
                throw new Exception("Failed to insert text comment into database.");
            }

            return Task.FromResult(true);
        }

        private Task<bool> InsertAudioCommentAsync(int videoId, string frameId, string url, decimal duration,int UserId, string commentfor)
        {
            if (frameId == null || frameId == "")
            {
                frameId = "NULL";
            }
            string insertQuery = "INSERT INTO AudioComments (VideoId, FrameId, UserId, AudioUrl, Duration, CreatedAt,commentfor) " +
                                "VALUES (" + videoId + ", " + (frameId) + ", " + UserId + ", '" + url + "', '" + duration + "', GETDATE(),'" + commentfor + "')";

            bool result = otms.ExecuteQuery(insertQuery);

            if (!result)
            {
                throw new Exception("Failed to insert audio comment into database.");
            }

            return Task.FromResult(true);
        }

        [HttpPost]
        [Route("edittextcomment/{commentid}/{text}")]
        private ActionResult EditTextcomment(int commentid,string text)
        {
            try
            {
                if (commentid == null || commentid == 0)
                    return Json(ApiResponse.Fail("No comments received."), JsonRequestBehavior.AllowGet);

                string insertQuery = "UPDATE TextComments set CommentText = '" + text + "',UpdatedAt = GETDATE() where TextCommentId=" + commentid + "";

                bool result = otms.ExecuteQuery(insertQuery);
                if (!result)
                {
                    throw new Exception("Failed to insert text comment into database.");
                }
                return Json(ApiResponse.Ok("Comment saved successfully."), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error saving comment: " + ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        [HttpPost]
        [Route("uploadframeimage")]
        public async Task<JsonResult> UploadFrame([System.Web.Http.FromBody] Framemodal framemodal)
        {
            try
            {
                if (string.IsNullOrEmpty(framemodal.Content))
                    return Json(ApiResponse.Fail("No frame image uploaded."));

                string frameNumQuery = $"SELECT ISNULL(MAX(FrameId) + 1, 1) FROM VideoFrames";
                var frameid = Convert.ToInt32(otms.GetSingleValue(frameNumQuery));
                string uploadedFrameUrl = UploadFrameAsync(framemodal.Content, framemodal.VideoId, frameid, System.Web.HttpContext.Current.Request);
                //string uploadedFrameUrl = await UploadToB2Async(framemodal.Content, "frame", System.Web.HttpContext.Current.Request);

                if (string.IsNullOrEmpty(uploadedFrameUrl))
                    return Json(ApiResponse.Fail("Frame upload URL not found."));

                string query = $@"INSERT INTO VideoFrames (VideoId, FrameTime, FrameImageUrl, CreatedAt,Framenum) OUTPUT INSERTED.FrameId 
                                VALUES ({framemodal.VideoId},'{framemodal.Frametime}', '{uploadedFrameUrl}', GETDATE(),'{frameid}')";

                var frameId = otms.GetSingleValue(query);

                return Json(ApiResponse.Ok(new
                {
                    FrameId = frameId,
                    FrameImageUrl = uploadedFrameUrl
                }));
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error uploading frame: " + ex.Message));
            }
        }

        [HttpPost]
        [Route("uploadeditedframe")]
        public async Task<JsonResult> UploadEditedFrame([System.Web.Http.FromBody] EditFrameModal editframemodal)
        {
            try
            {
                //var uri = new Uri(editframemodal.Fileurl);
                //var query = System.Web.HttpUtility.ParseQueryString(uri.Query);
                //string fileId = query["fileId"];
                //AuthorizeAccount();
                //// 1. Get original file name
                //string fileName = await GetFileNameFromFileIdAsync(fileId);

                //// 3. Upload new version with same fileName
                //string newUrl = "";
                //if (fileName == null)
                //{
                //    newUrl = await UploadToB2Async(editframemodal.Content, "frame", System.Web.HttpContext.Current.Request);
                //}
                //else
                //{
                //    newUrl = await UploadNewFrameVersion(editframemodal.Content, fileName);
                //}
                string newUrl = UploadFrameAsync(editframemodal.Content, editframemodal.VideoId, editframemodal.FrameId, System.Web.HttpContext.Current.Request);
                if (newUrl != "")
                {
                    otms.ExecuteQuery($"UPDATE VideoFrames SET FrameImageUrl='{newUrl}' WHERE FrameId={editframemodal.FrameId}");
                    //await DeleteFileAsync(fileName, fileId);
                }
                return Json(ApiResponse.Ok(true));
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error overriding frame: " + ex.Message));
            }
        }

        private string UploadAudioAsync(string base64Audio, System.Web.HttpRequest request)
        {
            try
            {
                var base64Data = base64Audio.Contains(",") ? base64Audio.Split(',')[1] : base64Audio;
                byte[] bytes = Convert.FromBase64String(base64Data);
                var fileName = "audio_" + DateTime.Now.Ticks + ".mp3";
                string appRoot = AppDomain.CurrentDomain.BaseDirectory;
                string savePath = Path.Combine(appRoot, "audio");
                if (!Directory.Exists(savePath))
                    Directory.CreateDirectory(savePath);

                string fullPath = Path.Combine(savePath, fileName);
                SaveDataUrlToFile(base64Audio, fullPath);
                // Build dynamic URL safely
                string baseUrl = $"{request.Url.Scheme}://{request.Url.Authority}{request.ApplicationPath.TrimEnd('/')}/";
                string relativePath = $"audio/{fileName}";
                string publicUrl = $"{baseUrl}{relativePath}".Replace("\\", "/");

                return publicUrl;
            }
            catch (Exception ex)
            {
                throw new Exception("Audio upload failed: " + ex.Message);
            }
        }

        private string UploadFrameAsync(string base64, int videoId, int frameNum, System.Web.HttpRequest request)
        {
            try
            {
                string fileName = $"frame_video_{videoId}_f{frameNum}.png";

                string appRoot = AppDomain.CurrentDomain.BaseDirectory;
                string savePath = Path.Combine(appRoot, "Screenshot", "frames");

                if (!Directory.Exists(savePath))
                    Directory.CreateDirectory(savePath);

                string fullPath = Path.Combine(savePath, fileName);
                SaveDataUrlToFile(base64, fullPath);

                // Build dynamic URL safely
                string baseUrl = $"{request.Url.Scheme}://{request.Url.Authority}{request.ApplicationPath.TrimEnd('/')}/";
                string relativePath = $"Screenshot/frames/{fileName}";
                string publicUrl = $"{baseUrl}{relativePath}".Replace("\\", "/");

                return publicUrl;
            }
            catch (Exception ex)
            {
                throw new Exception("Error saving frame image: " + ex.Message);
            }
        }

        public string SaveDataUrlToFile(string dataUrl, string savePath)
        {
            var matchGroups = Regex.Match(dataUrl, @"^data:((?<type>[\w\/]+))?;base64,(?<data>.+)$").Groups;
            var base64Data = matchGroups["data"].Value;
            var binData = Convert.FromBase64String(base64Data);
            System.IO.File.WriteAllBytes(savePath, binData);
            return savePath;
        }

        public static async Task<string> GetFileNameFromFileIdAsync(string fileId)
        {
            try
            {
                using (var client = new HttpClient())
                {
                    client.DefaultRequestHeaders.TryAddWithoutValidation("Authorization", BackBlazeB2.authToken);

                    var payload = new { fileId = fileId };
                    var json = JsonConvert.SerializeObject(payload);
                    var content = new StringContent(json, Encoding.UTF8, "application/json");

                    var response = await client.PostAsync($"{BackBlazeB2.apiURL}/b2api/v4/b2_get_file_info", content);
                    var result = await response.Content.ReadAsStringAsync();

                    // If API returns 404 (file not found)
                    if (response.StatusCode == System.Net.HttpStatusCode.NotFound)
                    {
                        return null;  // or return "false"
                    }

                    if (!response.IsSuccessStatusCode)
                        throw new Exception($"Error: {result}");

                    dynamic info = JsonConvert.DeserializeObject(result);
                    return info.fileName;
                }
            }
            catch (Exception ex)
            {
                throw new Exception("Error getting file info : " + ex.Message);
            }

        }

        public async Task<string> UploadNewFrameVersion(string base64, string fileName)
        {
            // Remove prefix if present
            if (base64.StartsWith("data:image"))
                base64 = base64.Substring(base64.IndexOf(",") + 1);

            byte[] fileBytes = Convert.FromBase64String(base64);

            using (HttpClient client = new HttpClient())
            {
                // Required Headers
                client.DefaultRequestHeaders.TryAddWithoutValidation("Authorization", BackBlazeB2.UploadAuthToken);
                client.DefaultRequestHeaders.TryAddWithoutValidation("X-Bz-File-Name", fileName);
                client.DefaultRequestHeaders.TryAddWithoutValidation("X-Bz-Content-Sha1", "do_not_verify");

                // Content must have Content-Type attached here
                var content = new ByteArrayContent(fileBytes);
                content.Headers.ContentType = new System.Net.Http.Headers.MediaTypeHeaderValue("image/png");

                // Send upload request
                var response = await client.PostAsync(BackBlazeB2.UploadURL, content);
                string result = await response.Content.ReadAsStringAsync();

                if (!response.IsSuccessStatusCode)
                    throw new Exception("B2 upload failed: " + result);

                dynamic json = JsonConvert.DeserializeObject(result);

                return $"{BackBlazeB2.downloadURL}/b2api/v2/b2_download_file_by_id?fileId={json["fileId"]}";
            }
        }

        public static async Task<string> UploadToB2Async(string base64Data, string fileType, System.Web.HttpRequest request)
        {
            try
            {
                string FileURL = "";
                string fileName = "";
                string contentType = "";
                string b2FileName = "";

                if (fileType.Equals("audio", StringComparison.OrdinalIgnoreCase))
                {
                    fileName = "audio_" + DateTime.Now.Ticks + ".mp3";
                    contentType = "audio/mp3";
                }
                else if (fileType.Equals("frame", StringComparison.OrdinalIgnoreCase))
                {
                    fileName = $"video_frame_" + DateTime.Now.Ticks + ".png";
                    contentType = "image/png";
                }
                else
                {
                    throw new Exception("Invalid fileType. Use 'audio' or 'frame'.");
                }
                // Prepare remote folder structure based on domain
                if (request.Url.Authority.Contains('.'))
                {
                    string folder = request.Url.Authority.Split('.')[0];
                    b2FileName = $"{folder}/{fileType}/{fileName}";
                }
                else
                {
                    b2FileName = $"{fileType}/{fileName}";
                }

                AuthorizeAccount();

                // 🔹 Decode Base64
                var base64Content = base64Data.Contains(",") ? base64Data.Split(',')[1] : base64Data;
                byte[] bytes = Convert.FromBase64String(base64Content);

                // 🔹 Compute SHA1 hash (required by B2)
                string sha1Str;
                using (SHA1 sha1 = SHA1.Create())
                {
                    byte[] hashData = sha1.ComputeHash(bytes, 0, bytes.Length);
                    sha1Str = BitConverter.ToString(hashData).Replace("-", "").ToLower();
                }

                // 🔹 Send to Backblaze
                System.Net.ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls | SecurityProtocolType.Tls11 | SecurityProtocolType.Tls12;

                HttpWebRequest uploadRequest = (HttpWebRequest)WebRequest.Create(BackBlazeB2.UploadURL);
                uploadRequest.Method = "POST";
                uploadRequest.Headers.Add("Authorization", BackBlazeB2.UploadAuthToken);
                uploadRequest.Headers.Add("X-Bz-File-Name", b2FileName);
                uploadRequest.Headers.Add("X-Bz-Content-Sha1", sha1Str);
                uploadRequest.Headers.Add("X-Bz-Info-Author", "system");
                uploadRequest.Headers.Add("X-Bz-Server-Side-Encryption", "AES256");
                uploadRequest.ContentType = contentType;

                // 🔹 Write bytes to stream
                using (var stream = await uploadRequest.GetRequestStreamAsync())
                {
                    await stream.WriteAsync(bytes, 0, bytes.Length);
                }

                // 🔹 Read Backblaze response
                using (var response = (HttpWebResponse)await uploadRequest.GetResponseAsync())
                using (var reader = new StreamReader(response.GetResponseStream()))
                {
                    string responseText = await reader.ReadToEndAsync();
                    JObject json = JObject.Parse(responseText);

                    if (!string.IsNullOrWhiteSpace(json["fileId"]?.ToString()))
                    {
                        FileURL = $"{BackBlazeB2.downloadURL}/b2api/v2/b2_download_file_by_id?fileId={json["fileId"]}";
                    }
                    else
                    {
                        throw new Exception("Upload failed — no fileId returned from Backblaze.");
                    }
                }

                return FileURL;
            }
            catch (Exception ex)
            {
                throw new Exception($"Upload to Backblaze failed: {ex.Message}");
            }
        }

        /****Delete File Methods*****/

        [HttpPost]
        [Route("deletecomment")]
        public async Task<JsonResult> DeleteComment([System.Web.Http.FromBody] DeleteCommentModal delmodel)
        {
            if (delmodel.CommentId == 0)
                return Json(ApiResponse.Fail("No comment received."), JsonRequestBehavior.AllowGet);

            try
            {
                string deleteQuery = "";

                if (delmodel.Type == "text")
                {
                    deleteQuery = "DELETE FROM TextComments WHERE TextCommentId = " + delmodel.CommentId;
                }
                else if (delmodel.Type == "audio")
                {
                    deleteQuery = "DELETE FROM AudioComments WHERE AudioCommentId = " + delmodel.CommentId;
                }

                var result = otms.ExecuteQuery(deleteQuery);

                if (result)
                {

                    if (!string.IsNullOrEmpty(delmodel.FileUrl))
                    {
                        if (delmodel.FileUrl.Contains("f000.backblazeb2.com"))
                        {
                            AuthorizeAccount();
                            var uri = new Uri(delmodel.FileUrl);
                            var query = HttpUtility.ParseQueryString(uri.Query);
                            string FileId = query["fileId"];
                            string fileName = await GetFileNameFromFileIdAsync(FileId);
                            await DeleteFileAsync(fileName, FileId);
                        }
                        else
                            DeleteLocalfile(delmodel.FileUrl, "audio");
                    }

                    return Json(ApiResponse.Ok("Comment deleted successfully."), JsonRequestBehavior.AllowGet);
                }
                else
                    return Json(ApiResponse.Fail("Comment not found."), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error deleting comment: " + ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        [HttpPost]
        [Route("deleteframefile/{frameid}/{fileurl}")]
        public async Task<JsonResult> DeleteFrameFile(int frameId, string frameimageurl)
        {
            if (frameId == 0)
                return Json(ApiResponse.Fail("No Frame received."), JsonRequestBehavior.AllowGet);

            try
            {

                otms.ExecuteQuery("DELETE FROM TextComments WHERE FrameId = " + frameId);
                DataTable dt = otms.GetDataTable("SELECT AudioUrl FROM AudioComments WHERE FrameId = " + frameId);

                otms.ExecuteQuery("DELETE FROM AudioComments WHERE FrameId = " + frameId);

                var result = otms.ExecuteQuery("DELETE FROM VideoFrames WHERE FrameId = " + frameId);

                foreach (DataRow row in dt.Rows)
                {
                    string fileUrl = row["AudioUrl"].ToString();

                    if (!string.IsNullOrEmpty(fileUrl))
                    {
                        if (fileUrl.Contains("f000.backblazeb2.com"))
                        {
                            AuthorizeAccount();
                            var uri = new Uri(frameimageurl);
                            var query = HttpUtility.ParseQueryString(uri.Query);
                            string FileId = query["fileId"];
                            string audiofileName = await GetFileNameFromFileIdAsync(FileId);
                            await DeleteFileAsync(audiofileName, FileId);
                        }
                        else
                            DeleteLocalfile(fileUrl, "audio");
                    }
                }
                if (!result)
                    return Json(ApiResponse.Fail("Frame not found."), JsonRequestBehavior.AllowGet);

                if (!string.IsNullOrEmpty(frameimageurl))
                {
                    if (frameimageurl.Contains("f000.backblazeb2.com"))
                    {
                        var uri = new Uri(frameimageurl);
                        var query = HttpUtility.ParseQueryString(uri.Query);
                        string FileId = query["fileId"];
                        string fileName = await GetFileNameFromFileIdAsync(FileId);
                        await DeleteFileAsync(fileName, FileId);
                    }
                    else
                        DeleteLocalfile(frameimageurl, "frame");
                }

                return Json(ApiResponse.Ok(dt), JsonRequestBehavior.AllowGet);
            }
            catch (Exception ex)
            {
                return Json(ApiResponse.Fail("Error deleting frame: " + ex.Message), JsonRequestBehavior.AllowGet);
            }
        }

        private bool DeleteLocalfile(string fileUrl, string filetype)
        {
            try
            {
                string localPath = GetLocalAudioPath(fileUrl, filetype);

                if (System.IO.File.Exists(localPath))
                {
                    System.IO.File.Delete(localPath);
                    return true;
                }
                return false;
            }
            catch (Exception ex)
            {
                throw new Exception("Error deleting audio file: " + ex.Message);
            }
        }

        private string GetLocalAudioPath(string fileUrl, string filetype)
        {
            if (string.IsNullOrEmpty(fileUrl))
                throw new ArgumentException("File URL is empty.");

            // Extract the relative path inside your domain
            Uri uri = new Uri(fileUrl);
            string relativePath = uri.AbsolutePath;   // /AMS/Screenshot/frames/frame_video_1_f2.png

            // Convert to local disk path (map virtual path to physical)
            string appRoot = AppDomain.CurrentDomain.BaseDirectory;  // Physical root

            // Remove leading slash
            if (relativePath.StartsWith("/"))
                relativePath = relativePath.Substring(1);            // AMS/Screenshot/frames/file.png

            // Build full local path
            string localPath = Path.Combine(appRoot, relativePath.Replace("/", "\\"));

            return localPath;
        }

        public static async Task<string> DeleteFileAsync(string fileName, string fileId)
        {
            try
            {
                using (var client = new HttpClient())
                {
                    client.DefaultRequestHeaders.TryAddWithoutValidation("Authorization", BackBlazeB2.authToken);

                    var payload = new
                    {
                        fileName = fileName,
                        fileId = fileId
                    };

                    var json = JsonConvert.SerializeObject(payload);
                    var content = new StringContent(json, Encoding.UTF8, "application/json");

                    var response = await client.PostAsync($"{BackBlazeB2.apiURL}/b2api/v2/b2_delete_file_version", content);
                    var result = await response.Content.ReadAsStringAsync();

                    if (!response.IsSuccessStatusCode)
                        throw new Exception($"Error deleting file: {result}");

                    return result; // contains deleted file info (fileName, fileId)
                }
            }
            catch (Exception ex)
            {
                throw new Exception("Exception : " + ex.Message);
            }
        }

        public static BackBlazeB2 AuthorizeAccount()
        {
            var BackBlazeB2 = new BackBlazeB2();

            string credentials = Convert.ToBase64String(Encoding.UTF8.GetBytes(applicationKeyId + ":" + applicationKey));
            HttpWebRequest webRequest = (HttpWebRequest)WebRequest.Create("https://api.backblazeb2.com/b2api/v2/b2_authorize_account");
            webRequest.Headers.Add("Authorization", "Basic " + credentials);
            webRequest.ContentType = "application/json; charset=utf-8";

            using (WebResponse response = webRequest.GetResponse())
            using (var reader = new StreamReader(response.GetResponseStream()))
            {
                var json = JObject.Parse(reader.ReadToEnd());
                BackBlazeB2.apiURL = json["apiUrl"].ToString();
                BackBlazeB2.authToken = json["authorizationToken"].ToString();
                BackBlazeB2.downloadURL = json["downloadUrl"].ToString();
                BackBlazeB2.bucketId = bucketId;
            }

            // 🔹 Get upload URL for this bucket
            HttpWebRequest getUploadURL = (HttpWebRequest)WebRequest.Create($"{BackBlazeB2.apiURL}/b2api/v2/b2_get_upload_url?bucketId={bucketId}");
            getUploadURL.Headers.Add("Authorization", BackBlazeB2.authToken);

            using (WebResponse uploadResponse = getUploadURL.GetResponse())
            using (var reader = new StreamReader(uploadResponse.GetResponseStream()))
            {
                var json = JObject.Parse(reader.ReadToEnd());
                BackBlazeB2.UploadURL = json["uploadUrl"].ToString();
                BackBlazeB2.UploadAuthToken = json["authorizationToken"].ToString();
            }

            return BackBlazeB2;
        }

    }
}