using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace OTMS.Models
{
    public class BackBlazeB2
    {
        public static string apiURL { get; set; }
        public static string authToken { get; set; }
        public static string bucketId { get; set; }
        public static string bucketname { get; set; }
        public static string UploadURL { get; set; }
        public static string UploadAuthToken { get; set; }
        public static string downloadURL { get; set; }
    }
}